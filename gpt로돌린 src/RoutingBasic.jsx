// RoutingBasic.jsx
import { useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  NavLink,
  Outlet,
  Link,
  useParams,
  useNavigate,
  Navigate,
} from 'react-router-dom';

const Container = styled.div
// 메인 네비게이션
const Main = ({ user }) => {
  const { username } = user;
  return (
    <div>
      <nav style={{ display: 'flex', gap: '10px' }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        {username === '' ? (
          <NavLink to="/login">Login</NavLink>
        ) : (
          <>
            <span>{username}님 환영합니다.</span>
            <NavLink to="/logout">Logout</NavLink>
          </>
        )}
      </nav>
      <Outlet />
    </div>
  );
};
// 홈
import styled from "styled-components";

const Home = () => {
  // styled-components 문법: 백틱(`) 안에 CSS 작성
  const MyButton = styled.button`
    background: transparent;
    border-radius: 3px;
    border: 1px solid var(--accent-color);
    color: var(--accent-color);
    display: inline-block;
    margin: 0.5rem 1rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      background: var(--accent-color);
      color: white;
    }
  `;

  return (
    <div>
      <h1>HOME page component</h1>
      <p>메인페이지 ...</p>
      <MyButton>Main Button</MyButton>
    </div>
  );
};


// 소개
const About = () => (
  <div>
    <h1>ABOUT page component</h1>
    <p>소개글 페이지 ...</p>
  </div>
);

// 블로그 데이터
const PostData = {
  post1: { title: '올해 가장 재미있는 영화', content: '영화 소개 글....' },
  post2: { title: '올해 가장 재미있는 공연', content: '공연 소개 글....' },
  post3: { title: '올해 가장 재미있는 뮤지컬', content: '뮤지컬 소개 글....' },
  post4: { title: '올해 가장 재미있는 도서', content: '도서 소개 글....' },
};

// 포스트 목록
const PostList = () => (
  <ul>
    {Object.entries(PostData).map(([postid, { title }]) => (
      <li key={postid}>
        <Link to={`/blog/${postid}`}>{title}</Link>
      </li>
    ))}
  </ul>
);

// 포스트 상세
const Post = () => {
  const { postid } = useParams();
  const post = PostData[postid];
  if (!post) return <p>존재하지 않는 게시물입니다.</p>;
  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  );
};

// 블로그 메인
const Blog = () => (
  <div>
    <h1>BLOG page component</h1>
    <p>블로그 페이지 ...</p>
    <Outlet />
  </div>
);

// 404
const NoPage = () => (
  <div>
    <h1>404: Not Found Error</h1>
    <p>Page is not found.</p>
  </div>
);

// 로그인
const Login = ({ setUser }) => {
  const [input, setInput] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleInput = (e) =>
    setInput({ ...input, [e.target.name]: e.target.value });

  const handleLogin = () => {
    if (input.username === 'admin' && input.password === '123') {
      setUser({ ...input, admin: true });
    } else {
      setUser({ ...input, admin: false });
    }
    navigate('/');
  };

  return (
    <div>
      <h2>User Login</h2>
      <span>Username: </span>
      <input type="text" name="username" onChange={handleInput} />
      <span>Password: </span>
      <input type="password" name="password" onChange={handleInput} />
      <button onClick={handleLogin}>Login</button>
      <p>User: {input.username} / {input.password}</p>
    </div>
  );
};

// 로그아웃
const Logout = ({ setUser }) => {
  const navigate = useNavigate();

  setUser({ username: '', password: '', admin: false });
  navigate('/');
  return null;
};

// 보호 라우트 (관리자 전용)
const ProtectPage = ({ user, children }) => {
  if (!user.admin) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// 어드민 페이지
const Admin = () => (
  <div>
    <h1>Admin page component</h1>
    <p>관리자 페이지 ...</p>
  </div>
);

// 전체 라우터 구성
const AppRouter = () => {
  const [user, setUser] = useState({
    username: '',
    password: '',
    admin: false,
  });

  return (
    <Routes>
      <Route path="/" element={<Main user={user} />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />}>
          <Route index element={<PostList />} />
          <Route path=":postid" element={<Post />} />
        </Route>
        <Route path="login" element={<Login setUser={setUser} />} />
        <Route path="logout" element={<Logout setUser={setUser} />} />
        <Route
          path="admin"
          element={
            <ProtectPage user={user}>
              <Admin />
            </ProtectPage>
          }
        />
        <Route path="*" element={<NoPage />} />
      </Route>
    </Routes>
  );
};

// 최상위 컴포넌트
export default function RoutingBasic() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}
