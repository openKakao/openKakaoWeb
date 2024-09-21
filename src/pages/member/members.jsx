import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import React, { useState } from 'react'
import MemberDataTable from './members-data-table';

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
                <Box
                    className="registArea"
                    sx={{ 
                        display: 'flex', 
                        flexDirection: 'row', 
                        gap: 1, // 간격을 줄임
                        padding: '8px', // 패딩 추가
                        alignItems: 'center' // 모든 요소를 세로로 가운데 정렬
                    }}
                >
                    <TextField
                        size="small"
                        label="오카 닉네임 입력"
                        variant="outlined"
                        value={newKakao}
                        onChange={(e) => setNewKakao(e.target.value)}
                        sx={{ fontSize: '0.875rem', width: '150px' }} // 글자 크기와 폭을 줄임
                    />
                    <TextField
                        size="small"    
                        label="본방 닉네임 입력"
                        variant="outlined"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        sx={{ fontSize: '0.875rem', width: '150px' }} // 글자 크기와 폭을 줄임
                    />
                    <FormControl sx={{ width: '100px' }} size="small"> 
                        <InputLabel id="newGender-label" sx={{ fontSize: '0.875rem' }}>성별 선택</InputLabel>
                        <Select
                            labelId="newGender-label"
                            value={newGender}
                            onChange={(e) => setNewGender(e.target.value)}
                            sx={{ fontSize: '0.875rem' }} // 글자 크기 줄임
                        >
                            <MenuItem value=""><em>성별 선택</em></MenuItem>
                            <MenuItem value="0">남</MenuItem>
                            <MenuItem value="1">여</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControl sx={{ width: '100px' }} size="small">
                        <InputLabel id="newStats-label" sx={{ fontSize: '0.875rem' }}>상태 선택</InputLabel>
                        <Select
                            labelId="newStats-label"
                            value={newStats}
                            onChange={(e) => setNewStats(e.target.value)}
                            sx={{ fontSize: '0.875rem' }} // 글자 크기 줄임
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
                        variant="contained"
                        color="primary"
                        onClick={handleRegisterNewMember}
                        sx={{ fontSize: '0.75rem', padding: '4px 8px' }} // 글자 크기와 패딩 줄임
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
                    sx={{ fontSize: '0.875rem', padding: '6px 12px' }} // 글자 크기와 패딩 줄임
                >
                    {showRegistArea ? '접기' : '새 멤버 등록'}
                </Button>
            </Box>
            <Box sx={{ marginTop: '10px', textAlign: 'left' }}>
                <MemberDataTable />
            </Box>
        </Box>

    )
}

export default Members