import { Box, Button, FormControlLabel, Radio, RadioGroup, TextField, Typography } from '@mui/material'
import { LocalizationProvider, MobileDatePicker } from '@mui/x-date-pickers';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import React from 'react'

const Statistics = () => {
  const handleMainClick = () => {
    // 메인으로 가는 함수 호출
    window.location.href = '/';
  };

  const handleDayClick = (event) => {
    // 일별 조회 데이터 함수 호출
    ajaxDayData(event.currentTarget);
  };

  const handleWeekClick = (event) => {
    // 주간 조회 데이터 함수 호출
    ajaxWeekData(event.currentTarget);
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ mb: 2 }}>
        <RadioGroup row name="checkHome" defaultValue="1">
          <FormControlLabel value="0" control={<Radio />} label="미본방러" />
          <FormControlLabel value="1" control={<Radio />} label="본방러" />
        </RadioGroup>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, alignItems:"flex-end" }}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer
            components={[
              'DatePicker',
              'MobileDatePicker',
              'DesktopDatePicker',
              'StaticDatePicker',
            ]}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <DemoItem label="시작일">
                <MobileDatePicker
                  defaultValue={dayjs('2022-04-17')}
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
                  defaultValue={dayjs('2022-04-17')}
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
          </DemoContainer>
        </LocalizationProvider>
        
        <Button 
          variant="outlined" 
          color="inherit" 
          onClick={handleWeekClick} 
          value="week">
          주간 조회
        </Button>
      </Box>
    </Box>
  )
}

export default Statistics