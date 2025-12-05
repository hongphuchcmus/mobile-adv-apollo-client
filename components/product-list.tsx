import {
  CartUpdateResponse,
  MutationAddToCartArgs,
  Product,
} from "@/generated/graphql";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { Alert, Button, FlatList, StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

type ProductsQuery = {
  products: Product[];
};

type AddToCartMutation = {
  addToCart: CartUpdateResponse;
};

const GET_PRODUCTS: TypedDocumentNode<ProductsQuery> = gql`
  query GetProducts {
    products {
      id
      name
      description
      price
    }
  }
`;

const ADD_TO_CART: TypedDocumentNode<
  AddToCartMutation,
  MutationAddToCartArgs
> = gql`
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

interface ProductListProps {
  userId: number;
  onAddToCart?: (product: Product, count: number) => void;
  onError?: (error: string) => void;
}

export function ProductList({
  userId,
  onAddToCart,
  onError,
}: ProductListProps) {
  const { data, loading, error } = useQuery(GET_PRODUCTS);
  const [addToCart, { loading: addingToCart }] = useMutation(ADD_TO_CART);

  const handleAddToCart = async (product: Product, count: number = 1) => {
    try {
      const result = await addToCart({
        variables: {
          userId,
          productId: product.id,
          count,
        },
      });

      if (!result.data) return;

      const response = result.data.addToCart;

      if (response.__typename === "CartUpdateSuccess") {
        Alert.alert("Success", `${product.name} added to cart!`);
        onAddToCart?.(product, count);
      } else if (response.__typename === "CartUpdateError") {
        Alert.alert("Error", response.message);
        onError?.(response.message);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      Alert.alert("Error", errorMsg);
      onError?.(errorMsg);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="default" style={styles.errorText}>
          Error loading products: {error.message}
        </ThemedText>
      </ThemedView>
    );
  }

  const products = data?.products || [];

  if (products.length == 0) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="default">No products available</ThemedText>
      </ThemedView>
    );
  }

  const renderProductCard = ({ item }: { item: Product }) => (
    <ThemedView style={styles.productCard}>
      <ThemedText type="defaultSemiBold">{item.name}</ThemedText>

      {item.description && (
        <ThemedText style={styles.description}>{item.description}</ThemedText>
      )}

      <ThemedText type="defaultSemiBold" style={styles.price}>
        ${item.price.toFixed(2)}
      </ThemedText>

      <Button
        onPress={() => handleAddToCart(item, 1)}
        disabled={addingToCart}
        title={addingToCart ? "Adding..." : "Add to Cart"}
      />
    </ThemedView>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderProductCard}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.listContainer}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  productCard: {
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  description: {
    fontSize: 14,
    marginVertical: 8,
  },
  price: {
    fontSize: 16,
    marginVertical: 8,
  },
  errorText: {
    color: "#ff6b6b",
  },
});
