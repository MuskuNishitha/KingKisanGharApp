import React, { useState, useEffect } from 'react';
import messaging from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';
import { Baseurl } from '../../../config/BaseUrl';
import axios from 'axios';



export async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
        console.log('Authorization status:', authStatus);
    }
}

export const notificationListener = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {

        onDisplayNotification(remoteMessage.notification)

    });

    // Check whether an initial notification is available
    messaging()
        .getInitialNotification()
        .then(remoteMessage => {
            if (remoteMessage) {

                // setInitialRoute(remoteMessage.data.type); // e.g. "Settings"
                onDisplayNotification(remoteMessage.notification)
            }
            // setLoading(false);
        });
}


export const getDevicetoken = async (userId) => {
    await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    if (token) {
        const config = {
            Headers: { 'Content-Type': 'application/json' },
        };
        const formdata = {
            deviceToken: token,
        }
        const url = `${Baseurl}/api/v1/notifications/new`;
        const resp = await axios.post(url, formdata, config);
    }
}


export async function onDisplayNotification(data) {

    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
    });

    // Display a notification
    // await notifee.displayNotification({
    //     title: 'Notification Title',
    //     body: 'Main body content of the notification',
    //     android: {
    //         channelId,
    //         // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
    //         // pressAction is needed if you want the notification to open the app when pressed
    //         pressAction: {
    //             id: 'default',
    //         },
    //     },
    // });
}