# CONNECTING AN EXTERNAL SENSOR TO AN MPVI PRO

The analog inputs on the MPVI Pro's Enhanced IO connector can be used to attach up to four devices (such as many types of wideband sensor) that generate an analog output.

## Enhanced I/O Connector Analog Inputs

The EIO connector provides the following for connecting analog inputs:

- Four high impedance, buffered, filtered, 10 bit 0-5v analog to digital conversion channels that can connect to almost any device.

- Input impedance greater than 4meg ohm.

- A/D inputs can tolerate short term over voltage without damage.

- Two ground reference tie points.

- Two sink to ground 190 milliamp maximum each, continuous duty device drivers.

Device Ouputs:

- Control external devices by providing a ground when commanded on.

- Driver circuits maximum current is 200 milliamps. Do not exceed these limits or you will damage the outputs.

- Always use a 200 ma fuse in line with you connected device.

- Blown output transistors will NOT be covered under warranty.

![](mpvi_eio_connector.png)

## Connecting Analog Devices

The following circuit shows the connection between the 0-5 volt analog output from an aftermarket wide band controller or EGT sensor (Exhaust Gas Temperature) using the supplied pigtail connector.

Refer to the manufacturer’s documentation on how to connect and configure their device.

The analog signal may be connected to any of the four inputs.

![](mpvi_analog.png)

## Connecting an Analog Input

1. Connect the analog signal from the external sensor to one of the four A/D inputs on the EIO connector.

2. Connect the ground from the sensor output to the ground on the EIO connector.

3. Ensure that your EIO connector is properly attached to your MPVI interface device.

4. Connect the interface device to a USB port on your computer and to the OBD-II port on the vehicle.

5. Open VCM Scanner and connect to the vehicle.

6. If the Channels list is not already open, click the tab on the left edge of the screen to display it.

7. Click the ![](gear-add2.png) icon in the Channels list. The [Channel Selector](Adding a Channel.md) window appears.

8. Go to **External Inputs** > **MPVI Pro** and then double-click on the A/D input that you connected the sensor to in Step 1.

9. The selected input should now appear in the Channels list. Right-click on it and select **Transform**. The Transform Selector window appears. This window specifies how the raw voltages received through the EIO connector must be transformed into usable sensor data.

    ![](Transform Selector.png)

10. Browse for the sensor you connected in Step 1. If the sensor appears in the list, select it and click **OK**.

    >**NOTE**: If the sensor does not appear in the list or you need to customize a transform to account for a signal/noise offset, you can define the appropriate transform manually. See [Defining Your Own Transform](Transforming%20a%20Channel.md#defining-your-own-transform) to complete channel setup.

11. Channel setup is now complete. It can now be added to gauges, graphs, charts, etc. just like any other channel. When selecting the parameter to include, use the transform you chose in Step 10.