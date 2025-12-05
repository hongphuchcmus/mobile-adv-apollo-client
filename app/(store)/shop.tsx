import { ProductList } from "@/components/product-list";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/context/auth-context";
import { Cart, Product, QueryCartArgs } from "@/generated/graphql";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet } from "react-native";

type CartQuery = {
  cart: Cart;
};

const GET_CART: TypedDocumentNode<CartQuery, QueryCartArgs> = gql`
  query GetCart($userId: Int!) {
    cart(userId: $userId) {
      owner {
        id
        name
        email
      }
      items {
        product {
          id
          name
          price
        }
        count
      }
    }
  }
`;

export default function ShopScreen() {
  const { user, loggedIn, loading } = useAuth();
  const [cartItems, setCartItems] = useState<
    Array<{ product: Product; count: number }>
  >([]);

  const {
    data: cartData,
    loading: cartLoading,
    refetch: refetchCart,
  } = useQuery(GET_CART, {
    variables: { userId: user?.id || 0 },
    skip: !user?.id,
  });

  useEffect(() => {
    if (cartData?.cart?.items) {
      setCartItems(cartData.cart.items);
    }
  }, [cartData]);

  const handleAddToCart = () => {
    refetchCart();
  };

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (!loggedIn || !user) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Please login to shop</ThemedText>
        <Button title="Login" onPress={() => router.push("/")} />
      </ThemedView>
    );
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0);

  return (
    <>
      <ThemedView style={styles.titleContainer}>
        <ThemedView style={styles.userCartInfo}>
          <ThemedText type="defaultSemiBold">{user.name}</ThemedText>
          <ThemedText>Cart ({totalItems})</ThemedText>
        </ThemedView>
        <Button
          title="View Cart"
          onPress={() => router.push("/(store)/cart")}
        />
      </ThemedView>

      <ProductList userId={user.id} onAddToCart={handleAddToCart} />
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  userCartInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
});
