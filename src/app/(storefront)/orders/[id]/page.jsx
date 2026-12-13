import OrderConfirmationView from '@/components/orders/OrderConfirmationView';

export default function OrderConfirmationPage({ params }) {
  return <OrderConfirmationView orderId={params.id} />;
}
