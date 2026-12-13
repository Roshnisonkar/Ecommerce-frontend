import { useSelector } from 'react-redux';

export default function useCart() {
  const { cart, status, actionStatus } = useSelector((state) => state.cart);
  const itemCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return { cart, itemCount, isLoading: status === 'loading', actionStatus };
}
