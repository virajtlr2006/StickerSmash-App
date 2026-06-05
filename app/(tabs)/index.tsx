import Button from "@/components/Button";
import * as MediaLibrary from 'expo-media-library';
import CircleButton from "@/components/CircleButton";
import EmojiList from "@/components/EmojiList";
import EmojiPicker from "@/components/EmojiPicker";
import EmojiSticker from "@/components/EmojiSticker";
import IconButton from "@/components/IconButton";
import ImageViewer from "@/components/ImageViewer";
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState, useRef } from "react";
import { ImageSourcePropType, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { captureRef } from 'react-native-view-shot';




// Default image shown before the user selects a photo.
const PlaceholderImage = "https://imgs.search.brave.com/v71ma_lY9nwaGADR3RGt0MlssRd_Y_Qi1bzh3SWy_hQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTky/MjU2Nzc0L3Bob3Rv/L3BhcmlzLWZyYW5j/ZS1jb3NwbGF5ZXJz/LXBhcnRpY2lwYXRl/LWluLXRoZS0yMDE4/LWphcGFuLWV4cG8t/ZXhoaWJpdGlvbi1v/bi1qdWx5LTUtMjAx/OC1pbi1wYXJpcy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/Znd3TWNmZ2ZkVlUx/Y0NvU2hkb0NiVUxL/RkhMYjZmR3FkOXUw/RnpNOUhHUT0";

// Styles for layout and spacing.
const styles = StyleSheet.create({
  // Main screen wrapper.
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  // Holds the preview image area.
  imageContainer: {
    flex: 1,
    paddingTop: 28,
  },
  // Holds action buttons at the bottom.
  footerContainer: {
    flex: 1 / 2,
    alignItems: 'center',
  },
  optionsContainer: {
    position: 'absolute',
    bottom: 80,
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

// Home screen component.
export default function Index() {

  const [permissionResponse, requestPermission] = ImagePicker.useMediaLibraryPermissions();

  const imageRef = useRef<View>(null);


  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [pickedEmoji, setPickedEmoji] = useState<ImageSourcePropType | undefined>(undefined);

  useEffect(() => {
    if (!permissionResponse?.granted) {
      requestPermission();
    }
  }, []);


  // Opens the image picker and handles the selected image result.
  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      // Restrict picker to images only.
      mediaTypes: ['images'],
      // Allow user to crop/edit selected image.
      allowsEditing: true,
      // Keep the highest image quality.
      quality: 1,
    });

    // If user selected an image, log result for now.
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri)
      setShowAppOptions(true)
    } else {
      // Inform user when no image is selected.
      alert('You did not select any image.');
    }
  };

  const onReset = () => {
    setShowAppOptions(false);
  };

  const onAddSticker = () => {
    setIsModalVisible(true)
  };

  const onSaveImageAsync = async () => {
    try {
      const localUri = await captureRef(imageRef, {
        height: 440,
        quality: 1,
      });

      await MediaLibrary.saveToLibraryAsync(localUri);
      if (localUri) {
        alert('Saved!');
      }
    } catch (e) {
      console.log(e);
    }
  };

  

  // Screen UI.
  return (
    <GestureHandlerRootView style={styles.container}>
      <View
        style={styles.container}
      >
        {/* Image preview section */}
        <View style={styles.imageContainer}>
           <View ref={imageRef} collapsable={false}>
          <ImageViewer sourceImage={selectedImage || PlaceholderImage} />
          {pickedEmoji && <EmojiSticker imageSize={40} stickerSource={pickedEmoji} />}
          </View>
        </View>
        {showAppOptions
          ? (
            <View style={styles.optionsContainer}>
              <View style={styles.optionsRow}>
                <IconButton icon="refresh" label="Reset" onPress={onReset} />
                <CircleButton onPress={onAddSticker} />
                <IconButton icon="save-alt" label="Save" onPress={onSaveImageAsync} />
              </View>
            </View>
          )
          : (<View style={styles.footerContainer}>
            <Button label="Choose a photo" theme="primary" onPress={pickImageAsync} />
            <Button label="Use this photo" />
          </View>)}
        {/* Action buttons section */}
        <EmojiPicker isVisible={isModalVisible} onClose={() => setIsModalVisible(false)}>
          <EmojiList onSelect={setPickedEmoji} onCloseModal={() => setIsModalVisible(false)} />
        </EmojiPicker>
      </View>
    </GestureHandlerRootView>


  );
}
