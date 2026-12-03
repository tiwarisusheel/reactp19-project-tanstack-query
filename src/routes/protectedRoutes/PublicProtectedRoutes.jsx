import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicProtectedRoutes = () => {
  const {user} = useSelector((store)=> store.auth);
  
  if(user){
     return <Navigate to={"/main"} />
  }

  return <Outlet />
}

export default PublicProtectedRoutes