import { useState } from "react";
import AddUser from "./adduser/addUser";
import User from "./getuser/user";
import UpdateUser from "./updateuser/updateUser";
import Login from "./Login";
import Signup from "./Signup";
import "./App.css";
import RefreshHandlers from "../RefreshHandlers";
import { Navigate, Route, Routes } from "react-router-dom";


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" replace />;
  };

  return (
    <>
      <RefreshHandlers setIsAuthenticated={setIsAuthenticated} />

      <Routes>
        Default Route
        <Route path="/" element={<Navigate to="/login" replace />} />

        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      
         <Route
          path="/user"
          element={<PrivateRoute element={<User />} />}
        />
        <Route
          path="/add"
          element={<PrivateRoute element={<AddUser />} />}
        />
        <Route
          path="/update/:id"
          element={<PrivateRoute element={<UpdateUser />} />}/>
      
      </Routes> 
    </>
  );
}

export default App;