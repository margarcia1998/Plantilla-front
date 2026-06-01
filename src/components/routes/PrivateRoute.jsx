import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../contexts/AuthContext';

const PrivateRoute = ({ children }) => { // eslint-disable-line react/prop-types
  const { state } = useContext(AuthContext);

  if (!state.authorized) {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;
