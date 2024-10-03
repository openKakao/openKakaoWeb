import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import MemberDataTable from "./members-data-table";
import axios from "axios";

const Members = () => {
  const [showRegistArea, setShowRegistArea] = useState(false);
  const [newKakao, setNewKakao] = useState("");
  const [newName, setNewName] = useState("");
  const [newGender, setNewGender] = useState("");
  const [newStats, setNewStats] = useState("");
  const [circleLoading, setCircleLoading] = useState(false);
  const [addMember, setAddMember] = useState({});

  const handleRegisterClick = () => {
    setShowRegistArea(!showRegistArea);
  };

  const handleRegisterNewMember = async () => {
    // 새 멤버 정보를 객체로 구성
    const newMemberData = {
      member: newKakao,
      name: newName,
      gender: newGender,
      home_flag: newStats,
    };

    try {
      setCircleLoading(true);
      // 서버로 POST 요청을 보내면서 newMemberData 객체 전달
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/member/regist`, newMemberData
      );
      if (response.status === 200) {
        setAddMember(response.data);
        alert("새 멤버 등록 성공");
      }
    } catch (e) {
      alert("멤버 등록 실패:", e);
    }finally{
      setCircleLoading(false);
    }

    // 로그로 출력 (등록된 데이터 확인용)
    console.log("새 멤버 등록:", newMemberData);

    // 등록 후 입력 필드를 초기화
    setNewKakao("");
    setNewName("");
    setNewGender("");
    setNewStats("");
  };

  return (
    <Box>
      {showRegistArea && (
        <Box
          className="registArea"
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 1, // 간격을 줄임
            padding: "8px", // 패딩 추가
            alignItems: "center", // 모든 요소를 세로로 가운데 정렬
          }}
        >
          <TextField
            size="small"
            label="오카 닉네임 입력"
            variant="outlined"
            value={newKakao}
            onChange={(e) => setNewKakao(e.target.value)}
            sx={{ fontSize: "0.875rem", width: "150px" }} // 글자 크기와 폭을 줄임
          />
          <TextField
            size="small"
            label="본방 닉네임 입력"
            variant="outlined"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            sx={{ fontSize: "0.875rem", width: "150px" }} // 글자 크기와 폭을 줄임
          />
          <FormControl sx={{ width: "100px" }} size="small">
            <InputLabel id="newGender-label" sx={{ fontSize: "0.875rem" }}>
              성별 선택
            </InputLabel>
            <Select
              labelId="newGender-label"
              value={newGender}
              onChange={(e) => setNewGender(Number(e.target.value))} // 숫자로 변환
              sx={{ fontSize: "0.875rem" }} // 글자 크기 줄임
            >
              <MenuItem value="">
                <em>성별 선택</em>
              </MenuItem>
              <MenuItem value={0}>남</MenuItem>
              <MenuItem value={1}>여</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ width: "100px" }} size="small">
            <InputLabel id="newStats-label" sx={{ fontSize: "0.875rem" }}>
              상태 선택
            </InputLabel>
            <Select
              labelId="newStats-label"
              value={newStats}
              onChange={(e) => setNewStats(Number(e.target.value))} // 숫자로 변환
              sx={{ fontSize: "0.875rem" }} // 글자 크기 줄임
            >
              <MenuItem value="">
                <em>상태 선택</em>
              </MenuItem>

              {/* 성별에 따른 상태 선택 옵션 */}
              {newGender === 0 && [
                <MenuItem key={0} value={0}>
                  비둘기
                </MenuItem>,
                <MenuItem key={1} value={1}>
                  바나나
                </MenuItem>,
              ]}

              {newGender === 1 && [
                <MenuItem key={0} value={0}>
                  병아리
                </MenuItem>,
                <MenuItem key={1} value={1}>
                  복숭아
                </MenuItem>,
              ]}
            </Select>
          </FormControl>

          <Button
            size="small"
            variant="contained"
            color="primary"
            onClick={handleRegisterNewMember}
            sx={{ fontSize: "0.75rem", padding: "4px 8px" }} // 글자 크기와 패딩 줄임
          >
            등록
          </Button>
        </Box>
      )}
      <Box className="btn_area" sx={{ marginTop: 1 }}>
        <Button
          variant="contained"
          color="success"
          onClick={handleRegisterClick}
          sx={{ fontSize: "0.875rem", padding: "6px 12px" }} // 글자 크기와 패딩 줄임
        >
          {showRegistArea ? "접기" : "새 멤버 등록"}
        </Button>
      </Box>
      <Box sx={{ marginTop: "10px", textAlign: "left" }}>
        <MemberDataTable addMember={addMember}/>
      </Box>

      {circleLoading && (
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

export default Members;
