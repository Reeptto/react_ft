export default function MangaList({daftarManga, deleteManga, endToogle}) {
    return (
        <div>
            <h3 style={{ color: '#7f8c8d' }}>Daftar Bacaan: </h3>

            <ul>
            {daftarManga.map((manga, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>

                <span style={{
                    textDecoration: manga.readStatus ? 'line-through' : 'none',
                    color: manga.readStatus ? 'gray' : 'black'
                }}>
                    {manga.title}
                </span>
                
                <button onClick={() => deleteManga(index)} style={{ marginLeft: '15px', color: 'red' }}>
                - Hapus
                </button>

                <button onClick={() => endToogle(index)} style={{ marginLeft: '15px', color: 'red' }}>
                    {manga.readStatus ? 'Batal': 'Selesai   '}
                </button>

                </li>
                
            ))}
            </ul>
        </div>
    )
}