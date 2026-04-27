import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import FillCart from './cart/FillCart';
import EmptyCart from './cart/EmptyCart';

const MainCart = ({route}) => {
  const {CartItems} = useSelector(store => store.Cart);

  return (
    <View>
      {CartItems.length > 0 ? (
        <>
          <FillCart />
        </>
      ) : (
        <>
          <EmptyCart />
        </>
      )}
    </View>
  );
};

export default MainCart;

const styles = StyleSheet.create({});
