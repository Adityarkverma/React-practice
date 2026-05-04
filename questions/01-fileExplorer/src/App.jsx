
import { useState } from 'react'
import './App.css'
import explorer from './data/folderData'
import Folder from './components/folder'
import useTraverseTree from './hooks/traverse';

function App() {
  
  const [explorerData, setExplorerData]=useState(explorer);

  const { insertNode,deleteNode } = useTraverseTree();

  const handleInsertNode = (folderId,item,isFolder)=>{
    const finalTree = insertNode(explorerData,folderId,item,isFolder);

    setExplorerData(finalTree);
  }

  const handleDeleteNode = (folderId)=>{
    const finalTree = deleteNode(explorerData,folderId);

    setExplorerData(finalTree);
  }

  return (
    <div className='App'>
      <Folder handleInsertNode={handleInsertNode} handleDeleteNode={handleDeleteNode} explorer = {explorerData}/>
        
    </div>
  )
}

export default App
