import TopBar from './TopBar';
import MainHeader from './MainHeader';

const Header = ({ onMobileMenuToggle, mobileMenuOpen }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <TopBar />
      <MainHeader onMobileMenuToggle={onMobileMenuToggle} mobileMenuOpen={mobileMenuOpen} />
    </header>
  );
};

export default Header;
