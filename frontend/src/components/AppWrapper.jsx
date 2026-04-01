import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AppWrapper = ({ children }) => {
  const navigate = useNavigate();
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    // Always show splash on app start
    navigate('/splash');
    setHasChecked(true);
  }, [navigate]);

  if (!hasChecked) {
    return null;
  }

  return children;
};

export default AppWrapper;
