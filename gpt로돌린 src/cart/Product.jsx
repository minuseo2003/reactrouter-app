// Product.jsx : 제품을 나열해서 보여주는 페이지
import { Link } from 'react-router-dom';  // ✅ Link 추가

// 제품 데이터
const products = [
  { id: 1, name: '무선마우스', price: 29000, image: '🖱️', desc: '화이트 색상의 빠른 블루투스 마우스' },
  { id: 2, name: '기계식키보드', price: 150000, image: '⌨️', desc: '게임전용 키보드' },
  { id: 3, name: '와이드모니터', price: 450000, image: '🖥️', desc: 'OLED 모니터' },
  { id: 4, name: '헤드폰', price: 330000, image: '🎧', desc: '프리미엄 사운드 블루투스 헤드폰' },
  { id: 5, name: '웹캠', price: 29000, image: '📷', desc: '1080p HD 화질의 웹캠' },
  { id: 6, name: '마이크', price: 29000, image: '🎤', desc: '화이트 색상의 고감도 USB 마이크' },
];

export default function Product() {
  return (
    <div>
      <h1>제품 목록</h1>
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '80%' }}>
        <thead>
          <tr>
            <th>이미지</th>
            <th>제품명</th>
            <th>가격</th>
            <th>상세보기</th>
            <th>장바구니</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td style={{ fontSize: '40px', textAlign: 'center' }}>{product.image}</td>
              <td>{product.name}</td>
              <td>{product.price.toLocaleString()}원</td>
              <td>
                {/* ✅ 백틱 사용 */}
                <Link to={`/products/${product.id}`}>상세보기</Link>
              </td>
              <td>
                <button>담기</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
