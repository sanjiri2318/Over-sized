import { supabase } from "@/integrations/supabase/client";

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  color: string;
  size: string;
}

interface OrderEmailData {
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  orderId: string;
  address?: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
  };
}

export const useOrderEmail = () => {
  const sendOrderEmail = async (orderData: OrderEmailData) => {
    try {
      const { data, error } = await supabase.functions.invoke('send-order-email', {
        body: orderData
      });

      if (error) {
        console.error('Error sending order email:', error);
        throw error;
      }

      console.log('Order email sent successfully:', data);
      return data;
    } catch (error) {
      console.error('Failed to send order email:', error);
      throw error;
    }
  };

  return { sendOrderEmail };
};