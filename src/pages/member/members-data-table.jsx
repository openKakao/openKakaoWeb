import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const MemberDataTable = () => {
    const [members, setMembers] = useState([]);
    // const members = [
    //     {
    //       no: 1,
    //       member: '무채 31 경기 남',
    //       name: '무채',
    //       gender: 0, // 0: 남, 1: 여
    //       home_flag: 1, // 예시: 1 = 바나나/복숭아, 0 = 비둘기/병아리
    //       rest_flag: 1, // 1: 휴식, 0: 휴식 아님
    //       ban_flag: 1, // 1: 정지, 0: 정지 아님
    //       twoNum_flag: 0, // 1: 투넘버, 0: 투넘버 아님
    //       dawn_flag: 0, // 1: 새벽러, 0: 새벽러 아님
    //     },
    //     // 다른 멤버 데이터 추가
    //   ];

      useEffect(() => {
        const fetchMembers = async () => {
            try {
                // const response = await axios.get('http://3.35.81.206:18080/member/memberManage');
                // const response = await axios.get('http://localhost:18080/member/memberManage');
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/member/memberManage`);

                console.log(response);
                setMembers(response.data); // assuming the API returns an array of members
            } catch (error) {
                console.error('Failed to fetch members:', error);
            }
        };

        fetchMembers();
    }, []); // Empty dependency array means this effect runs once on mount

    const handleEditMember = (no) => {
        // 멤버 수정 처리 로직
        console.log(`Edit member with no: ${no}`);
    };
    
    const handleDeleteMember = (no) => {
        // 멤버 삭제 처리 로직
        console.log(`Delete member with no: ${no}`);
    };
    return (
        <Box className="table_area" sx={{ marginTop: '15px' }}>
            <Table stickyHeader className="table table-bordered table-striped" sx={{ width: '100%', '& .MuiTableCell-root': { fontSize: '0.875rem', padding: '6px' } }}>
                <TableHead >
                    <TableRow sx={{ height: 40 }}>
                        <TableCell sx={{ width: '3%', textAlign: 'center' }}>No</TableCell>
                        <TableCell sx={{ width: '20%', textAlign: 'center' }}>오카</TableCell>
                        <TableCell sx={{ width: '10%', textAlign: 'center' }}>본방닉</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>성별</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>상태</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>휴식</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>정지</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>투넘버</TableCell>
                        <TableCell sx={{ width: '8%', textAlign: 'center' }}>새벽러</TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>액션</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {members.map((member, index) => (
                        <TableRow hover key={member.no} className={`row${member.no}`} sx={{ height: 40 }}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell className={`rowKakao${member.no}`}>{member.member}</TableCell>
                            <TableCell className={`rowName${member.no}`}>{member.name}</TableCell>
                            <TableCell className={`rowGender${member.no}`}>
                                {member.gender === 0 ? '남' : '여'}
                            </TableCell>
                            <TableCell className={`rowStats${member.no}`}>
                                {member.gender === 0 ? (
                                    member.home_flag === 1 ? '바나나' : '비둘기'
                                ) : (
                                    member.home_flag === 1 ? '복숭아' : '병아리'
                                )}
                            </TableCell>
                            <TableCell className={`restStats${member.no}`}>
                                {member.rest_flag === 1 ? '휴식' : ''}
                            </TableCell>
                            <TableCell className={`banStats${member.no}`}>
                                {member.ban_flag === 1 ? '정지' : ''}
                            </TableCell>
                            <TableCell className={`twoNumStats${member.no}`}>
                                {member.twoNum_flag === 1 ? '투넘버' : ''}
                            </TableCell>
                            <TableCell className={`dawnStats${member.no}`}>
                                {member.dawn_flag === 1 ? '새벽러' : ''}
                            </TableCell>
                            <TableCell className={`buttonArea${member.no}`}>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    size="small"
                                    onClick={() => handleEditMember(member.no)}
                                    sx={{ fontSize: '0.75rem' }}
                                >
                                    수정
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="small"
                                    onClick={() => handleDeleteMember(member.no)}
                                    sx={{ fontSize: '0.75rem', marginLeft: 1 }}
                                >
                                    삭제
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

        </Box>
    )
}

export default MemberDataTable