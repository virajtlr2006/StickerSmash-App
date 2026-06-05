import React from 'react'
import { Image, StyleSheet } from 'react-native'

const ImageViewer = ({sourceImage}:{sourceImage:string}) => {
  return (
     <Image source={{uri: sourceImage}} style={styles.image} />
  )
}

export default ImageViewer

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  }
})