import { Button } from '@mui/material'
import React from 'react'
import { exportProject } from '../redux/ProjectApiCalls';

function Export() {

  const handleExport = () => {
    let project = "name";
      exportProject(project);
    
  } 
  return (
    <div className="page-header-block">
    <h1 className="page-heading">Export Project</h1>
    <Button variant='contained' onClick={handleExport}>Export Project</Button>
</div>
  )
}

export default Export