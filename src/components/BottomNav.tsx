import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, Sparkles, ShoppingBag, User } from 'lucide-react';
import { useShop, NavTab } from '../context/ShopContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, cartCount } = useShop();

  const items: Array<{
    key: NavTab;
    label: string;
    to: string;
    icon: React.ReactNode;
    isCenter?: boolean;
  }> = [
    { key: 'home', label: 'Home', to: '/home', icon: <Home className="w-5 h-5" /> },
    { key: 'explore', label: 'Explore', to: '/explore', icon: <Search className="w-5 h-5" /> },
    {
      key: 'mix-match',
      label: 'Style AI',
      to: '/mix-match',
      icon: <Sparkles className="w-5 h-5" />,
      isCenter: true,
    },
    { key: 'cart', label: 'Cart', to: '/cart', icon: <ShoppingBag className="w-5 h-5" /> },
    { key: 'profile', label: 'Profile', to: '/profile', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 w-full chrome-surface border-t border-[#D9C2CF] px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center">
        {items.map((item) => {
          const isActive = activeTab === item.key;

          if (item.isCenter) {
            return (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => setActiveTab(item.key)}
                aria-label="Mix & Match AI Stylist"
                className="flex flex-col items-center justify-center min-h-[44px]"
              >
                <span
                  className={`w-12 h-12 -mt-3 rounded-full flex items-center justify-center transition-transform active:scale-95 border-2 ${
                    isActive
                      ? 'mauve-pill text-white border-white'
                      : 'chrome-surface text-[#2C1C25] border-white'
                  }`}
                >
                  {item.icon}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.key}
              to={item.to}
              onClick={() => setActiveTab(item.key)}
              className={`relative flex flex-col items-center justify-center min-h-[46px] rounded-xl transition-colors ${
                isActive ? 'text-[#8A4E68]' : 'text-[#6D5663] hover:text-[#2C1C25]'
              }`}
            >
              <span
                className={`relative p-1.5 rounded-full ${
                  isActive ? 'bg-[#E9CDD9]/80' : ''
                }`}
              >
                {item.icon}
                {item.key === 'cart' && cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#A46580] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold mt-0.5 whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
