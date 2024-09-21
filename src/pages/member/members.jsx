import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import React, { useState } from 'react'

const Members = () => {
    const [showRegistArea, setShowRegistArea] = useState(false);
    const [newKakao, setNewKakao] = useState('');
    const [newName, setNewName] = useState('');
    const [newGender, setNewGender] = useState('');
    const [newStats, setNewStats] = useState('');

    const handleRegisterClick = () => {
        setShowRegistArea(!showRegistArea);
    };
    
    const handleRegisterNewMember = () => {
        // 새 멤버 등록 처리 로직
        console.log('새 멤버 등록:', { newKakao, newName, newGender, newStats });
    };
    
    return (
        <Box>
            {showRegistArea && (
            <Box className="registArea" sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
                <TextField
                size="small"
                label="오카 닉네임 입력"
                variant="outlined"
                value={newKakao}
                onChange={(e) => setNewKakao(e.target.value)}
                />
                <TextField
                size="small"    
                label="본방 닉네임 입력"
                variant="outlined"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                />
                <FormControl sx={{width:'10%'}} size="small">
                <InputLabel id="newGender-label">성별 선택</InputLabel>
                <Select
                    labelId="newGender-label"
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value)}
                >
                    <MenuItem value=""><em>성별 선택</em></MenuItem>
                    <MenuItem value="0">남</MenuItem>
                    <MenuItem value="1">여</MenuItem>
                </Select>
                </FormControl>
                <FormControl sx={{width:'10%'}} size="small">
                <InputLabel id="newStats-label">상태 선택</InputLabel>
                <Select
                    labelId="newStats-label"
                    value={newStats}
                    onChange={(e) => setNewStats(e.target.value)}
                >
                    <MenuItem value=""><em>상태 선택</em></MenuItem>
                    <MenuItem value="0">비둘기</MenuItem>
                    <MenuItem value="1">바나나</MenuItem>
                    <MenuItem value="2">병아리</MenuItem>
                    <MenuItem value="3">복숭아</MenuItem>
                </Select>
                </FormControl>
                <Button
                size='small'
                variant="outlined"
                color="primary"
                onClick={handleRegisterNewMember}
                >
                등록
                </Button>
            </Box>
            )}
            <Box className="btn_area" sx={{ marginTop: 2 }}>
            <Button
                variant="contained"
                color="success"
                onClick={handleRegisterClick}
            >
                {showRegistArea ? '접기' : '새 멤버 등록'}
            </Button>
            </Box>
        </Box>
    )
}

export default Members