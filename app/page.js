
export default function Home() {
  const games = [
    "Ghép đôi kiến thức",
    "Ai là CPU?",
    "Đua xe kiến thức",
    "Vòng quay may mắn",
    "Thoát khỏi mê cung",
    "Lật thẻ ghi nhớ",
    "Rung chuông vàng",
    "Xây dựng máy tính"
  ];

  return (
    <main style={{padding:'40px',fontFamily:'Arial'}}>
      <h1>🎮 HỆ ĐIỀU HÀNH PHIÊU LƯU KÝ</h1>
      <p>Website trò chơi tương tác về Hệ điều hành</p>
      <ul>
        {games.map((g,i)=><li key={i}>{g}</li>)}
      </ul>
      <p>Sẵn sàng triển khai lên GitHub và Vercel.</p>
    </main>
  );
}
