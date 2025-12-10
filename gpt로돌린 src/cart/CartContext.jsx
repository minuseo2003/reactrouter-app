// CartContext.jsx : 전역 상태 관리를 위한 컨텍스트 관리 컴포넌트

import { createContext, useContext } from "react";

const initialState = {
    items: [], //장바구니 배열
    totalAmount: 0, //장바구니 물품의 총 금액
    totalQuantity: 0 //장바구니 물품 개수
};
// Reducer 함수 정의 

// Context 생성
const CartContext = createContext();

//컨텍스트 제공자 컴포넌트 생성
export function CartProvider({ children }) {
    const products = [
  { id: 1, name: '무선마우스', price: 29000, image: '🖱️', desc: '화이트 색상의 빠른 블루투스 마우스' },
  { id: 2, name: '기계식키보드', price: 150000, image: '⌨️', desc: '게임전용 키보드' },
  { id: 3, name: '와이드모니터', price: 450000, image: '🖥️', desc: 'OLED 모니터' },
  { id: 4, name: '헤드폰', price: 330000, image: '🎧', desc: '프리미엄 사운드 블루투스 헤드폰' },
  { id: 5, name: '웹캠', price: 29000, image: '📷', desc: '1080p HD 화질의 웹캠' },
  { id: 6, name: '마이크', price: 29000, image: '🎤', desc: '화이트 색상의 고감도 USB 마이크' },
];
// children 에게 제공할 데이터 목록
const value = {
    PRODUCT : products
}

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

//커스텀 후크 함수 정의
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}