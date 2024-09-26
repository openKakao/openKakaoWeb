import { MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react'

const StatsDataTable = ({ data }) => {
    const [avgDivisor, setAvgDivisor] = useState(1);
  
    const calculateAvg = (sum) => {
        return (sum / avgDivisor).toFixed(0);
    };

    const applyStylesBasedOnCondition = (item, avg, index) => {
        let failText = '';
        let backgroundColor = '#ffffff';
        let color = '#000000';
  
        if (item.gender === 0) {
            const threshold = item.twoNum_flag ? 80 : item.dawn_flag ? 50 : 150;
  
            if (avg < threshold) {
                failText = '주간미달';
                backgroundColor = '#ee6284';
                color = '#ffffff';
            }
        }
  
        return { failText, backgroundColor, color };
    };

    return (
        <>
            <Box mt={2} mb={2}>
                <Typography>평균값 선택 (나누는 값)</Typography>
                <Select value={avgDivisor} onChange={(e) => setAvgDivisor(e.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                    <MenuItem key={val} value={val}>
                    {val}
                    </MenuItem>
                ))}
                </Select>
            </Box>

            <TableContainer>
                <Table>
                <TableHead>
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
                    <TableCell>비고</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((item, index) => {
                    const avg = calculateAvg(item.sum);
                    const styles = applyStylesBasedOnCondition(item, avg, index);

                    return (
                        <TableRow key={index} sx={{ backgroundColor: styles.backgroundColor }}>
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
                            {avg} {item.twoNum_flag && '(투넘버)'} {item.dawn_flag && '(새벽러)'}
                        </TableCell>
                        <TableCell sx={{ color: styles.color }}>{styles.failText}</TableCell>
                        </TableRow>
                    );
                    })}
                </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}

export default StatsDataTable