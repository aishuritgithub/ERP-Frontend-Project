<button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
  Login
</button>

import React from 'react';
import { handleLogin } from '../../services/authService';

const Login: React.FC = () => {
  return (
    <div>
      <h2>Login</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
import { handleLogin } from '../../services/authService';
