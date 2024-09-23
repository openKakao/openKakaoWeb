import { Box, Button, FormControl, FormControlLabel, MenuItem, Radio, RadioGroup, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { LocalizationProvider, MobileDatePicker } from '@mui/x-date-pickers';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/ko'; // 한글 로케일 가져오기
import React, { useState } from 'react'

// dayjs의 로케일을 한국어로 설정
dayjs.locale('ko');

const Statistics = () => {

  const [selectedHome, setSelectedHome] = useState('1');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [data, setData] = useState([]);
  const [avgDivisor, setAvgDivisor] = useState(1);

  const handleDateChange = (date) => {
      setStartDate(date);
      let newEndDate = new Date(date);
      newEndDate.setDate(newEndDate.getDate() + 6);
      setEndDate(newEndDate);
  };

  const handleWeekDataFetch = (order = '0') => {
      if (!startDate) {
          alert('날짜를 선택해주세요.');
          return;
      }

      // axios.post('/stats/getWeekData', {
      //     type: 'week',
      //     day: startDate.toISOString().split('T')[0],
      //     isHome: selectedHome,
      //     order
      // }).then(response => {
      //     setData(response.data);
      // });
  };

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
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ mb: 2 }}>
        <FormControl component="fieldset">
            <RadioGroup row value={selectedHome} onChange={(e) => setSelectedHome(e.target.value)}>
                <FormControlLabel value="0" control={<Radio />} label="미본방러" />
                <FormControlLabel value="1" control={<Radio />} label="본방러" />
            </RadioGroup>
        </FormControl>
      </Box>
      <Box sx={{ display: 'flex', gap: 1, alignItems:"flex-end" }}>
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ko"> {/* 로케일을 명시적으로 설정 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DemoItem label="시작일">
              <MobileDatePicker
                format="YYYY-MM-DD"
                onChange={handleDateChange}
                slotProps={{
                  textField: {
                    sx: { 
                      width: '200px',
                      '& .MuiInputBase-input': {
                        padding: '8px',
                        fontSize: '14px',
                      },
                    },
                  },
                }}
              />
            </DemoItem>
            <Typography variant="body1" sx={{ mx: 1 }}>~</Typography>
            <DemoItem label="종료일">
              <MobileDatePicker
                format="YYYY-MM-DD"
                onChange={handleDateChange}
                slotProps={{
                  textField: {
                    sx: { 
                      width: '200px',
                      '& .MuiInputBase-input': {
                        padding: '8px',
                        fontSize: '14px',
                      },
                    },
                  },
                }}
              />
            </DemoItem>
          </Box>
        </LocalizationProvider>
        
        <Button 
          variant="outlined" 
          color="inherit" 
          onClick={handleWeekDataFetch} 
          value="week">
          주간 조회
        </Button>
      </Box>

      <Box mt={2} mb={2}>
        <Typography>평균값 선택 (나누는 값)</Typography>
        <Select
            value={avgDivisor}
            onChange={(e) => setAvgDivisor(e.target.value)}
        >
            {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                <MenuItem key={val} value={val}>{val}</MenuItem>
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
                            <TableCell>{avg} {item.twoNum_flag && '(투넘버)'} {item.dawn_flag && '(새벽러)'}</TableCell>
                            <TableCell sx={{ color: styles.color }}>{styles.failText}</TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default Statistics