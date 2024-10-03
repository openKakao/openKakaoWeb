import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow, Typography, TextField, Select, MenuItem, Checkbox, CircularProgress } from '@mui/material'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import _ from 'lodash';

const MemberDataTable = ({addMember}) => {
    const [members, setMembers] = useState([]);
    const [editingMemberNo, setEditingMemberNo] = useState(null); // 현재 수정 중인 멤버 번호
    const [error, setError] = useState(null); // Error state
    const [loading, setLoading] = useState(true); // Loading state
    const [circleLoading, setCircleLoading] = useState(false);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/member/memberManage`);

                if (Array.isArray(response.data)) {
                    setMembers(response.data);
                } else {
                    setError('멤버 데이터 조회 실패');
                }
            } catch (error) {
                console.error('멤버 데이터 조회 실패:', error);
                setError('멤버 데이터 조회 실패. 잠시 후 다시 시도하거나 관리자에게 문의해주세요.');
            } finally {
                setLoading(false);
            }
        };

        fetchMembers();
    }, []);

    useEffect( () => {
        setMembers(prevMembers => [...prevMembers, addMember]);
    }, [addMember])
    const handleEditMember = (no) => {
        setEditingMemberNo(no); // 수정할 멤버의 번호를 설정
    };

    const handleSaveMember = async (no) => {
        const data = _.find(members, {no : no});
        const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/member/update`, data);

        setEditingMemberNo(null); // 수정 완료 후, 수정 모드를 종료
    };

    const handleDeleteMember = async (no) => {
        const name = _.get(_.find(members, { no: no }), 'member', undefined);
        if(confirm(name + "삭제 하시겠습니까??")){
            try {
                const response = await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/member/delete/${no}`);
                if (response.status === 200) {
                    // 멤버 삭제가 성공했을 때 상태에서 해당 멤버를 제거
                    setMembers(prevMembers => prevMembers.filter(member => member.no !== no));
                    alert(`${name} 삭제 완료`);
                } else {
                    alert('멤버 삭제에 실패했습니다. 다시 시도해주세요.');
                }
            } catch (error) {
                alert('멤버 삭제에 실패했습니다. 다시 시도해주세요.')
            }finally{
            }
        }
        // 멤버 삭제 처리 로직
        console.log(`Delete member with no: ${no}`);
    };

    const handleInputChange = (e, memberNo, field) => {
        const { value, checked, type } = e.target;
        
        setMembers(prevMembers => {
            // memberNo에 해당하는 멤버를 찾음
            const member = prevMembers.find(member => member.no === memberNo);
    
            if (member) {
                // Checkbox 처리
                if (type === 'checkbox') {
                    if (['rest_flag', 'ban_flag', 'twoNum_flag', 'dawn_flag'].includes(field)) {
                        member[field] = checked ? 1 : 0; // 체크박스 값에 따라 1 또는 0으로 설정
                    }
                } else {
                    // Selectbox 또는 TextField 처리
                    member[field] = value;
                }
    
                // 전체 배열을 불변성 유지하면서 수정된 멤버만 반영
                return prevMembers.map(m => (m.no === memberNo ? member : m));
            }
    
            return prevMembers;
        });
    };

    if (loading) {
        return <Typography>Loading...</Typography>;
    }

    if (error) {
        return <Typography color="error">{error}</Typography>;
    }

    if (members.length === 0) {
        return <Typography>No members found.</Typography>;
    }

    return (
        <Box className="table_area" sx={{ marginTop: '15px' }}>
            <Table stickyHeader className="table table-bordered table-striped" sx={{ width: '100%', '& .MuiTableCell-root': { fontSize: '0.875rem', padding: '6px' } }}>
                <TableHead>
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
                            <TableCell sx={{ textAlign: 'center' }}>{index + 1}</TableCell>

                            {/* 오카 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <TextField
                                        value={member.member}
                                        onChange={(e) => handleInputChange(e, member.no, 'member')}
                                        size="small"
                                    />
                                ) : (
                                    member.member
                                )}
                            </TableCell>

                            {/* 본방닉 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <TextField
                                        value={member.name}
                                        onChange={(e) => handleInputChange(e, member.no, 'name')}
                                        size="small"
                                    />
                                ) : (
                                    member.name
                                )}
                            </TableCell>

                            {/* 성별 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Select
                                        value={member.gender}
                                        onChange={(e) => handleInputChange(e, member.no, 'gender')}
                                        size="small"
                                    >
                                        <MenuItem value={0}>남</MenuItem>
                                        <MenuItem value={1}>여</MenuItem>
                                    </Select>
                                ) : (
                                    member.gender === 0 ? '남' : '여'
                                )}
                            </TableCell>

                            {/* 상태 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Select
                                        value={member.home_flag}
                                        onChange={(e) => handleInputChange(e, member.no, 'home_flag')}
                                        size="small"
                                    >
                                        <MenuItem value={1}>복숭아</MenuItem>
                                        <MenuItem value={0}>병아리</MenuItem>
                                        <MenuItem value={2}>바나나</MenuItem>
                                        <MenuItem value={3}>비둘기</MenuItem>
                                    </Select>
                                ) : (
                                    member.gender === 0 ? (member.home_flag === 1 ? '바나나' : '비둘기') : (member.home_flag === 1 ? '복숭아' : '병아리')
                                )}
                            </TableCell>

                            {/* 휴식 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Checkbox
                                        checked={member.rest_flag === 1}
                                        onChange={(e) => handleInputChange(e, member.no, 'rest_flag')}
                                    />
                                ) : (
                                    member.rest_flag === 1 ? '휴식' : ''
                                )}
                            </TableCell>

                            {/* 정지 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Checkbox
                                        checked={member.ban_flag === 1}
                                        onChange={(e) => handleInputChange(e, member.no, 'ban_flag')}
                                    />
                                ) : (
                                    member.ban_flag === 1 ? '정지' : ''
                                )}
                            </TableCell>

                            {/* 투넘버 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Checkbox
                                        checked={member.twoNum_flag === 1}
                                        onChange={(e) => handleInputChange(e, member.no, 'twoNum_flag')}
                                    />
                                ) : (
                                    member.twoNum_flag === 1 ? '투넘버' : ''
                                )}
                            </TableCell>

                            {/* 새벽러 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <Checkbox
                                        checked={member.dawn_flag === 1}
                                        onChange={(e) => handleInputChange(e, member.no, 'dawn_flag')}
                                    />
                                ) : (
                                    member.dawn_flag === 1 ? '새벽러' : ''
                                )}
                            </TableCell>

                            {/* 액션 버튼 */}
                            <TableCell sx={{ textAlign: 'center' }}>
                                {editingMemberNo === member.no ? (
                                    <>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="small"
                                            onClick={() => handleSaveMember(member.no)}
                                            sx={{ fontSize: '0.75rem' }}
                                        >
                                            저장
                                        </Button>
                                        <Button
                                            variant="contained"
                                            color="error"
                                            size="small"
                                            onClick={() => setEditingMemberNo(null)}
                                            sx={{ fontSize: '0.75rem', marginLeft: 1 }}
                                        >
                                            취소
                                        </Button>
                                    </>
                                ) : (
                                    <>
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
                                    </>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
};

export default MemberDataTable;
