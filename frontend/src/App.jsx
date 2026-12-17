import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Chat from "./pages/Chat"
import { AuthProvider } from "./context/AuthContext"
import { useAuth } from "./context/useAuth"

const ProtectedRoute = ({children}) => {
  const {authUser, loading} = useAuth();

  if(loading){
    return <div>Loading...</div>
  }

  if(!authUser){
    return <Navigate to="/" replace/>
  }
  return children;
};

const App = () => {
  return (
    <div>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/chat" element={<ProtectedRoute>
              <Chat/>
            </ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" />} />
            
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  )
}

export default App;
