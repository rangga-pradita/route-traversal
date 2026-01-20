import { Routes, Route, Link, Outlet, useParams } from "react-router-dom";

function Home(){
  return <h2>Selamat Datang, di Halaman Utama</h2>
}

function Users(){
  const users = [
    {id:1, name: "Ardha"},
    {id:2, name: "Riffi"},
  ];

  return(
    <>
      <h2>List User</h2>
      <ul>
        {users.map((u)=>(
          <li key={u.id}>
            <Link to={`/users/${u.id}`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function UserDetail(){
  const {user_id} = useParams();

  return(
    <>
      <h2>Detail User ID: {user_id}</h2>

      <nav>
        <Link to="posts">Post</Link> |{""}
        <Link to="comments">Comment</Link>
      </nav>

      <hr/>
      <Outlet/>
    </>
  );
}

function UserPosts(){
  const {user_id} = useParams();

  return(
    <>
      <h3>Post User {user_id}</h3>
      <ul>
        <li>
          Post 1 - <Link to="1/edit">Edit</Link>
        </li>
        <li>
          Post 2 - <Link to="2/edit">Edit</Link>
        </li>
      </ul>
    </>
  );
}

function EditPost(){
  const {user_id, post_id} = useParams();

  return(
    <h3>
      Edit Post {post_id} milik user {user_id}
    </h3>
  );
}

function UserComments(){
  const {user_id} = useParams();

  return <h3>Comment User {user_id}</h3>
}

export default function App(){
  return(
    <>
      <nav>
        <Link to="/">Home</Link> |{""}
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/users" element={<Users/>}/>

        <Route path="/users/:user_id" element={<UserDetail/>}>
          <Route path="posts" element={<UserPosts/>}/>
          <Route path="posts/:post_id/edit" element={<EditPost/>}/>
          <Route path="comments" element={<UserComments/>}/>
        </Route>
      </Routes>
    </>
  );
}