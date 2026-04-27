import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import EmptyOrder from './orders/EmptyOrder';
import FillOrder from './orders/FillOrder';

const MainOrder = () => {
  const {clientOrder} = useSelector(store => store.Order);
  console.log(clientOrder.length);

  return (
    <View>
      {clientOrder.length > 0 ? (
        <>
          <FillOrder />
        </>
      ) : (
        <>
          <EmptyOrder />
        </>
      )}
    </View>
  );
};

export default MainOrder;

const styles = StyleSheet.create({});
