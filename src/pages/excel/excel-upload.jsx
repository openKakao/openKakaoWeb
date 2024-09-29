import { Button, Input, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { LocalizationProvider, MobileDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoItem } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import React, { useState } from "react";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import SendIcon from "@mui/icons-material/Send";
import CircularProgress from '@mui/material/CircularProgress';

import { styled } from "@mui/material/styles";
import axios from "axios";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const ExcelUpload = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [excelFile, setExcelFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileNames, setFileNames] = useState([]);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setFileNames(files.map((file) => file.name));
    setExcelFile(event.target.files[0]);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const getDayOfWeek = (date) => {
    const weekDays = ["일", "월", "화", "수", "목", "금", "토"];
    return weekDays[dayjs(date).day()];
  };

  const handleExcelUpload = async () => {
    const formData = new FormData();
    const date = dayjs(selectedDate).format("YYYY-MM-DD");
    const day = getDayOfWeek(selectedDate);

    formData.append("excelFile", excelFile);
    formData.append("selectDate", date);
    formData.append("selectDay", day);

    if (!formData.get("selectDate")) {
      alert("날짜를 선택해주세요");
      return;
    }

    if (excelFile === null) {
      alert("첨부된 엑셀 파일이 없습니다.");
      return;
    }

    setLoading(true);
    try {
      const result = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/stats/excelUpload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (result.data > 0) {
        alert(`${result.data} 건 데이터 등록 완료`);
      } else {
        alert("데이터 등록 실패");
      }
    } catch (error) {
      console.error("데이터 등록 중 오류 발생:", error);
    } finally {
      setLoading(false);
      window.location.reload();
    }
  };

  return (
    <Box
      className="all_area"
      sx={{
        margin: "2% 0 0 2%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Box
        className="date_area"
        sx={{ display: "flex", gap: 2, marginBottom: 2 }}
      >
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ko">
          <DemoItem label="등록일" sx={{ textAlign: "left" }}>
            <MobileDatePicker
              format="YYYY-MM-DD"
              onChange={handleDateChange}
              slotProps={{
                textField: {
                  sx: {
                    width: "200px",
                    "& .MuiInputBase-input": {
                      padding: "8px",
                      fontSize: "14px",
                    },
                  },
                },
              }}
            />
          </DemoItem>
        </LocalizationProvider>
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <Button
            component="label"
            role={undefined}
            variant="contained"
            tabIndex={-1}
            startIcon={<CloudUploadIcon />}
          >
            엑셀 업로드
            <input
              type="file"
              onChange={handleFileChange}
              multiple
              style={{ display: "none" }} // Visually hide the input
            />
          </Button>

          {fileNames.length > 0 ? (
            <Typography variant="body2" sx={{ marginLeft: 1 }}>
              {fileNames.join(", ")}
            </Typography>
          ) : (
            <Typography variant="body2" sx={{ marginLeft: 1 }}>
              선택된 파일 없음
            </Typography>
          )}
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "flex-end" }}>
        <Button
          variant="contained"
          color="success"
          endIcon={<SendIcon />}
          onClick={handleExcelUpload}
        >
          등록
        </Button>
        <Typography
          variant="caption"
          component="span"
          sx={{
            color: "red",
            marginLeft: 1,
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          (※엑셀 파일(.xls)만 등록 가능)
        </Typography>
      </Box>
      {loading && (
        <Box
          className="mask_area"
          sx={{
            position: "absolute",
            zIndex: 9000,
            backgroundColor: "rgba(0, 0, 0, 0.3)", // 불투명한 뒷 배경
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress />{" "}
          {/* CircularProgress 컴포넌트 사용 */}
        </Box>
      )}
    </Box>
  );
};

export default ExcelUpload;
