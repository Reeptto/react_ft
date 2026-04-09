import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import MangaList from './mangaList'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [chapter, setChapter] = useState(0)
  const [newInput, setNewInput] = useState('')
  const [listMangaku, setListMangaku] = useState (() => {
    const saveData = localStorage.getItem('mangaCollection')

    if (saveData) {
      return JSON.parse(saveData)
    }
    
    return [
      {title: 'One Piece', readStatus: false},
      {title: 'Naruto', readStatus: false},
      {title: 'Bleach', readStatus: false},
    ]
  })
  const addManga = () => {
    if (newInput === '') return;

    const newManga = {title: newInput, readStatus: false}
      setListMangaku([...listMangaku, newManga])
      setNewInput('')
  }
  const deleteManga = (deletedIndex) => {
    const newList = listMangaku.filter((manga, index) => index !== deletedIndex)
    setListMangaku(newList)
  }
  const endToogle = (editedIndex) => {
    const newList = [...listMangaku]

    newList[editedIndex].readStatus = !newList[editedIndex].readStatus

    setListMangaku(newList)
  }

  useEffect(() => {
    localStorage.setItem('mangaCollection', JSON.stringify(listMangaku))
  }, [listMangaku])

  return (
    <>
      <div className='container'>
        <h2>Koleksi MYManga</h2>

        <div className='input-group' style={{
          marginBottom: '20px'
          }}>
          <input  type="text" placeholder='Masukkan Judul Baru...' value={newInput} onChange={(e) => setNewInput(e.target.value)}/>
          <button className='btn-tambah' onClick={addManga}>+ Tambah</button>
        </div>
        
        <MangaList daftarManga={listMangaku} deleteManga={deleteManga} endToogle={endToogle}/>

        <div className='counter-box'>
          <p>Total chapter dibaca: <b>{chapter}</b></p>
          <button onClick={() => setChapter(chapter + 1)}>
            + Baca Chapter Berikutnya
          </button>
        </div>
      </div> 
    </>
  )
}

export default App
