import { useParams } from "react-router-dom"
import { useCart } from "./CartContext";
//ProductDetail.jsx : 선택한 제품의 상세정보를 보여주는 페이지
export default function ProductDetail() {
    const { id } = useParams(); // URL 주소 줄에 전달되는 파라미터 가져오기
    const { PRODUCTS } = useCart(); // context 나옴. 구조분해해서 원하는 항목을 꺼내옴.
    const product = PRODUCTS.find(p => p.id === Number(id));
    if (!product) {
        return (
            <div>
                <h3>제품을 찾을수 없습니다.</h3>
                <Link to='/products'>목록으로 돌아가기</Link>
            </div>
        )
    }
    return (
        <div>  
            <h2>{product.name}</h2>
            <p>{product.image}</p>
            <p>{product.price}원</p>
            <p>{product.desc}</p>
            <button>장바구니 담기</button>
        </div>
    )
}