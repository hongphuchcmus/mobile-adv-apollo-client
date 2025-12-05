import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/context/auth-context";
import {
  Cart,
  CartUpdateResponse,
  MutationAddToCartArgs,
  MutationRemoveFromCartArgs,
  QueryCartArgs,
} from "@/generated/graphql";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { router } from "expo-router";
import { Alert, Button, FlatList, StyleSheet } from "react-native";

type CartQuery = {
  cart: Cart;
};

type CartMutation = {
  addToCart?: CartUpdateResponse;
  removeFromCart?: CartUpdateResponse;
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

const ADD_TO_CART: TypedDocumentNode<CartMutation, MutationAddToCartArgs> = gql`
  mutation AddToCart($userId: Int!, $productId: Int!, $count: Int) {
    addToCart(userId: $userId, productId: $productId, count: $count) {
      ... on CartUpdateSuccess {
        success
        message
      }
      ... on CartUpdateError {
        success
        message
      }
    }
  }
`;

const REMOVE_FROM_CART: TypedDocumentNode<
  CartMutation,
  MutationRemoveFromCartArgs
> = gql`
  mutation RemoveFromCart($userId: Int!, $productId: Int!, $count: Int) {
    removeFromCart(userId: $userId, productId: $productId, count: $count) {
      ... on CartUpdateSuccess {
        success
        message
      }
      ... on CartUpdateError {
        success
        message
      }
    }
  }
`;

export default function CartScreen() {
  const { user, loggedIn, loading: authLoading } = useAuth();

  const {
    data: cartData,
    loading: cartLoading,
    refetch,
  } = useQuery(GET_CART, {
    variables: { userId: user?.id || 0 },
    skip: !user?.id,
  });

  const [addToCart] = useMutation(ADD_TO_CART);
  const [removeFromCart] = useMutation(REMOVE_FROM_CART);

  if (authLoading) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (!loggedIn || !user) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Please login to view cart</ThemedText>
        <Button title="Login" onPress={() => router.push("/")} />
      </ThemedView>
    );
  }

  const cartItems = cartData?.cart?.items || [];

  const handleIncrease = async (productId: number) => {
    try {
      const result = await addToCart({
        variables: { userId: user.id, productId, count: 1 },
      });

      if (result.data?.addToCart?.__typename == "CartUpdateSuccess") {
        refetch();
      } else if (result.data?.addToCart?.__typename == "CartUpdateError") {
        console.error("Error adding to cart:", result.data.addToCart.message);
        Alert.alert("Error", result.data.addToCart.message);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      Alert.alert("Error", "Failed to update cart");
    }
  };

  const handleDecrease = async (productId: number) => {
    try {
      const result = await removeFromCart({
        variables: { userId: user.id, productId, count: 1 },
      });

      if (!result.data) return;

      if (result.data.removeFromCart?.__typename == "CartUpdateSuccess") {
        refetch();
      } else if (result.data.removeFromCart?.__typename == "CartUpdateError") {
        Alert.alert("Error", result.data.removeFromCart.message);
      }
    } catch (err) {
      Alert.alert("Error", "Failed to update cart");
    }
  };

  if (cartItems.length == 0) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Your cart is empty</ThemedText>
      </ThemedView>
    );
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.count,
    0
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={({ item }) => (
          <ThemedView style={styles.cartItem}>
            <ThemedView style={styles.itemInfo}>
              <ThemedText type="defaultSemiBold">
                {item.product.name}
              </ThemedText>
              <ThemedText style={styles.itemPrice}>
                ${item.product.price.toFixed(2)} each
              </ThemedText>
            </ThemedView>

            <ThemedView style={styles.quantityContainer}>
              <Button
                title="-"
                onPress={() => handleDecrease(item.product.id)}
              />
              <ThemedText style={styles.quantity}>{item.count}</ThemedText>
              <Button
                title="+"
                onPress={() => handleIncrease(item.product.id)}
              />
            </ThemedView>

            <ThemedText type="defaultSemiBold" style={styles.subtotal}>
              ${(item.product.price * item.count).toFixed(2)}
            </ThemedText>
          </ThemedView>
        )}
        contentContainerStyle={styles.listContainer}
      />

      <ThemedView style={styles.totalContainer}>
        <ThemedText type="defaultSemiBold">Total:</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.totalPrice}>
          ${total.toFixed(2)}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  itemInfo: {
    flex: 1,
  },
  itemPrice: {
    fontSize: 14,
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 8,
  },
  quantity: {
    fontSize: 16,
    fontWeight: "600",
    minWidth: 30,
    textAlign: "center",
  },
  subtotal: {
    fontSize: 16,
    minWidth: 70,
    textAlign: "right",
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  totalPrice: {
    color: "#007AFF",
  },
});
