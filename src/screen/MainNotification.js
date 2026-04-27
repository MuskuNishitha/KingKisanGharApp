import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FillNotifications from './Notificationss/FillNotifications'
import EmptyNotifications from './Notificationss/EmptyNotifications'

const MainNotification = () => {
    return (
        <View>
            {/* <FillNotifications /> */}
            <EmptyNotifications />
        </View>
    )
}

export default MainNotification

const styles = StyleSheet.create({})