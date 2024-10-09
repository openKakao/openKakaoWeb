import { Box, Button, FormControl, FormControlLabel, MenuItem, Radio, RadioGroup, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { LocalizationProvider, MobileDatePicker } from '@mui/x-date-pickers';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/ko'; // 한글 로케일 가져오기
import React, { useState } from 'react'
import axios from 'axios';
import StatisticsDataTable from './stats-data-table';

// dayjs의 로케일을 한국어로 설정
dayjs.locale('ko');

const Statistics = () => {

  const [isHome, setIsHome] = useState('1');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [statsData, setStatsData] = useState([]);
  const [newStartDate, setNewStartDate] = useState('');

  const handleDateChange = (date) => {
      setStartDate(date);
      let newEndDate = new Date(date);
      newEndDate.setDate(newEndDate.getDate() + 6);
      setEndDate(newEndDate);
  };

  const handleWeekDataFetch = async () => {
      if (!startDate) {
          alert('날짜를 선택해주세요.');
          return;
      }
      const data = {
        isHome: isHome,
        day: dayjs(startDate).format('YYYY-MM-DD')
      }
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/stats/getWeekData`, data);
      
      if (Array.isArray(response.data)) {
        setStatsData(response.data);
        setNewStartDate(startDate);
      } else {
        setError('멤버 데이터 조회 실패');
      }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ mb: 2 }}>
        <FormControl component="fieldset">
            <RadioGroup row value={isHome} onChange={(e) => setIsHome(e.target.value)}>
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
              <MobileDatePicker disabled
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

      <StatisticsDataTable stats={statsData} startDate={newStartDate} />
    </Box>
  )
}

export default Statistics