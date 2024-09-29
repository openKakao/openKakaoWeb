import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import { Box, Button } from '@mui/material'
import Statistics from './pages/stats/statistics'
import Members from './pages/member/members'
import Data from './pages/data'
import FileUpload from './pages/fileUpload'
import ExcelUpload from './pages/excel/excel-upload'

function App() {

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'start', borderBottom: '1px solid black' }}>
        <Button component={Link} to="/stats" variant="outlined" color="black" sx={{ marginX: '15px', marginBottom: '10px' }}>
          통계 조회
        </Button>
        <Button component={Link} to="/members" variant="outlined" color="black" sx={{ marginX: '15px', marginBottom: '10px' }}>
          멤버 관리
        </Button>
        <Button component={Link} to="/data" variant="outlined" color="black" sx={{ marginX: '15px', marginBottom: '10px' }}>
          데이터 관리
        </Button>
        <Button component={Link} to="/upload" variant="outlined" color="black" sx={{ marginX: '15px', marginBottom: '10px' }}>
          파일 등록
        </Button>
      </Box>
      <Box sx={{ padding: '20px' }}>
        <Routes>
          <Route path="/stats" element={<Statistics />} />
          <Route path="/members" element={<Members />} />
          <Route path="/data" element={<Data />} />
          <Route path="/upload" element={<ExcelUpload />} />
        </Routes>
      </Box>
    </>
  )
}

export default App
