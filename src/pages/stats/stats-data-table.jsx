import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { LocalizationProvider, MobileDatePicker } from "@mui/x-date-pickers";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import "dayjs/locale/ko"; // 한글 로케일 가져오기
import React, { useState } from "react";

// dayjs의 로케일을 한국어로 설정
dayjs.locale("ko");

const StatisticsDataTable = ({ stats, startDate }) => {
  const [avgDivisor, setAvgDivisor] = useState(1);

  const calculateAvg = (sum) => {
    return (sum / avgDivisor).toFixed(0);
  };
  const applyRowStyles = (item) => {
    if (item.gender === 0 && item.home_flag === 0) {
      return "#b8cce4"; // gender가 0이고 home_flag가 0인 경우
    } else if (item.gender === 0 && item.home_flag === 1) {
      if (item.gender === 0 && (item.ban_flag === 1 || item.rest_flag === 1)){
        return "#bf82f5";
      }else{
        return "#feff97"; // gender가 0이고 home_flag가 1인 경우
      }
    } else if (item.gender === 1) {
      return "#fac090"; // gender가 1인 경우
    }
    return "#ffffff"; // 기본값 (white)
  };

  const applyCellStyles = (avg, item) => {
    let backgroundColor = "#ffffff";
    let color = "#000000";
    let failText = "";

    if (item.gender === 0) {
      const threshold = item.ban_flag===1 || item.rest_flag===1 ? 0 : item.dawn_flag===1 ? 50 : item.twoNum_flag===1 ? 80 : 200;
      if (avg < threshold) {
        failText = "주간미달";
        backgroundColor = "#ee6284"; // 주간미달의 셀에만 색상을 적용
        color = "#ffffff";
      }
    }

    return { backgroundColor, color, failText };
  };

  // 조회 날짜로부터 6일간의 날짜 배열 생성
  const getWeekDates = () => {
    if (!startDate) return [];

    // startDate에서 -6일부터 시작해서 startDate까지의 날짜 배열 생성
    const dates = Array.from({ length: 7 }, (_, i) =>
      dayjs(startDate).subtract(6 - i, "day").format("YYYY-MM-DD")
    );
  
    // startDate의 요일을 구함 (월요일을 1, ..., 일요일을 7로 설정)
    const dayOfWeek = (dayjs(startDate).day() + 6) % 7 + 1;
  
    // 날짜 배열을 요일 + 1 번째에 맞춰 재배치
    const rotatedDates = Array(7).fill(null);
    dates.forEach((date, index) => {
      rotatedDates[(index + dayOfWeek) % 7] = date;
    });
  
    return rotatedDates;
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <TableContainer sx={{ overflowX: "auto", minWidth: '1000px' }}> {/* 가로 스크롤 추가 */}
        <Table
          sx={{
            minWidth: 650,
            "& .MuiTableCell-root": {
              padding: "5px",
              paddingX: "10px",
              fontSize: "0.875rem", // 기본 폰트 크기
            },
            "@media (max-width: 600px)": {
              "& .MuiTableCell-root": {
                padding: "2px", // 모바일에서는 패딩 더 줄이기
                fontSize: "0.75rem", // 폰트 크기 더 작게
              },
              "& th, & td": {
                whiteSpace: "nowrap", // 줄바꿈 방지
              },
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              {getWeekDates().map((date, index) => (
                  <TableCell key={index}>{date}</TableCell>
              ))}
            </TableRow>
            <TableRow>
              <TableCell>이름</TableCell>
              <TableCell>월</TableCell>
              <TableCell>화</TableCell>
              <TableCell>수</TableCell>
              <TableCell>목</TableCell>
              <TableCell>금</TableCell>
              <TableCell>토</TableCell>
              <TableCell>일</TableCell>
              <TableCell>합계</TableCell>
              <TableCell>평균</TableCell>
              <TableCell>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography mr={2}>나누는 값</Typography>
                  <Select
                    size="small"
                    value={avgDivisor}
                    onChange={(e) => setAvgDivisor(e.target.value)}
                    sx={{
                      minWidth: "50px", // 최소 너비를 줄여서 크기를 작게 설정
                      padding: "2px", // padding을 줄여서 내부 공간을 축소
                      fontSize: "0.875rem", // 글씨 크기를 줄임
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                      <MenuItem key={val} value={val}>
                        {val}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map((item, index) => {
              const avg = calculateAvg(item.sum);
              const rowColor = applyRowStyles(item);
              const { backgroundColor, color, failText } = applyCellStyles(
                avg,
                item
              );
              
              return (
                <TableRow key={index} sx={{ backgroundColor: rowColor }}>
                  <TableCell>{item.person}</TableCell>
                  <TableCell>{item.mon}</TableCell>
                  <TableCell>{item.tue}</TableCell>
                  <TableCell>{item.wed}</TableCell>
                  <TableCell>{item.thu}</TableCell>
                  <TableCell>{item.fri}</TableCell>
                  <TableCell>{item.sat}</TableCell>
                  <TableCell>{item.sun}</TableCell>
                  <TableCell>{item.sum}</TableCell>
                  <TableCell>
                    {avg} {item.twoNum_flag == 1 ? "(투넘버)" : ""}{" "}
                    {item.dawn_flag == 1 ? "(새벽러)" : ""}
                  </TableCell>
                  <TableCell sx={{ backgroundColor, color }}>
                    {failText}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default StatisticsDataTable;
