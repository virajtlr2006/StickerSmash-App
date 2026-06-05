import { StyleSheet, Text, View } from "react-native";
import { Link } from 'expo-router';
import { Image } from 'expo-image';
import ImageViewer from "@/components/ImageViewer";
import Button from "@/components/Button";


const PlaceholderImage = "https://imgs.search.brave.com/v71ma_lY9nwaGADR3RGt0MlssRd_Y_Qi1bzh3SWy_hQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTky/MjU2Nzc0L3Bob3Rv/L3BhcmlzLWZyYW5j/ZS1jb3NwbGF5ZXJz/LXBhcnRpY2lwYXRl/LWluLXRoZS0yMDE4/LWphcGFuLWV4cG8t/ZXhoaWJpdGlvbi1v/bi1qdWx5LTUtMjAx/OC1pbi1wYXJpcy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/Znd3TWNmZ2ZkVlUx/Y0NvU2hkb0NiVUxL/RkhMYjZmR3FkOXUw/RnpNOUhHUT0";

// Style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: 28,
  },
  footerContainer: {
    flex: 1/2,
    alignItems: 'center',
  },
});

// Function for the HomePage
export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <View style={styles.imageContainer}>
        <ImageViewer sourceImage={PlaceholderImage} />
      </View>
      <View style={styles.footerContainer}>
        <Button label="Choose a photo" theme="primary" />
        <Button label="Use this photo" />
      </View>
    </View>
  );
}
