---
id: OpenVibe
title: OpenViBE
---

[OpenViBE](https://openvibe.inria.fr/) is a free, open-source program for building brain-computer interface (BCI) experiments. You build your processing pipeline by connecting blocks in a visual editor, without writing code. It is developed by Inria, a French research institute.

:::note
This guide was written for an older version of OpenViBE. Menu names and screenshots may look different.
:::

## Overview

There are two ways to connect OpenBCI boards to OpenViBE:

| Method | Boards | How it works |
| --- | --- | --- |
| [Method 1: OpenBCI driver](#method-1-connect-directly-to-cyton-or-cytondaisy-using-dongle) | Cyton, Cyton + Daisy | OpenViBE connects directly to the board through the USB Dongle. |
| [Method 2: LSL from the OpenBCI GUI](#method-2-stream-from-the-openbci-gui-to-openvibe-via-lsl) | Any OpenBCI board, including Ganglion | The OpenBCI GUI connects to the board and streams data to OpenViBE using [LSL](Software/CompatibleThirdPartySoftware/04-LSL.md). |

## Setting Up Your Environment

OpenViBE's [supported architectures page](https://openvibe.inria.fr/supported-architectures/) lists **Windows 10 and 11** and some Linux distributions (Ubuntu and Fedora). macOS is not on the list.

- **Windows**: Follow the [FTDI Buffer Fix on Windows](Troubleshooting/04-FTDI_Fix_Windows.md) tutorial to properly connect your OpenBCI board. Then, continue with this tutorial.
- **Linux**: Follow the [FTDI Buffer Fix on Linux](Troubleshooting/03-FTDI_Fix_Linux.md) tutorial. This guide was written for Windows, so the serial port of your Dongle will have a different name (for example, `/dev/ttyUSB0` instead of `COM3`).

## Installation

Download the latest OpenViBE installer from the [OpenViBE downloads page](https://openvibe.inria.fr/downloads/).

## Method 1: Connect Directly to Cyton or Cyton+Daisy using Dongle

### Getting Started

Connect your OpenBCI board and make sure it is recognized as a COM port and its latency is set to 1 ms. For troubleshooting, read our [OpenBCI on Windows tutorial](Troubleshooting/04-FTDI_Fix_Windows.md).

Start the OpenViBE Signal Acquisition Server (SAS). **C: &gt; Program Files &gt; openvibe &gt; openvibe-acquisition-server** (normally shows up when searching “openvibe” in start menu).

![COM Selection](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/com-select.jpg)

1.  In the SAS, select the OpenBCI option ("unstable" means not thoroughly tested) from the drop-down list.
2.  Then open **Driver Properties**. In the Device option, select the COM port number your OpenBCI board is connected to.
3.  In the SAS Preference menu, change the drift tolerance from 2 ms (default) to 10 ms.
4.  Press Connect. If you encounter an error, troubleshoot as follows:
    - Look at the terminal window that the SAS opens up. It provides a verbose report on the SAS's condition.
    - Often, pressing the restart button on the OpenBCI board, or disconnecting/reconnecting the dongle, will fix connection issues.
    - If the error reports that it cannot open the selected port, make sure the COM port selected in the driver options matches your board.

### Configure OpenViBE Designer

**[Click here to download the OpenBCI-OpenViBE example XML File.](https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/files/Start_OBCI_Cyton.xml)** This file is a pre-made graph that will display both the EEG channels and the AUX channels. For the Cyton, the AUX channels correspond to accelerometer values in the three cardinal directions.

Open the OpenViBE Designer GUI. If you are not using the example XML file, a blank page should open as shown below:

![image](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/OpenViBE_designer.JPG)

In the toolbar on the right, expand the "Acquisition and IO" folder and select "Acquisition client." This object represents the input stream from the OpenBCI board. Click and drag the Acquisition client into the design space.

![image](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/OpenViBE_acquision_client.JPG)

From the same toolbar, expand the "Visualization" folder, then the "Basic" folder, and select "Signal display." Click and drag the Signal display box into the design space. Connect the similarly colored triangles of the two boxes.

![image](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/OpenViBE_signal_display.JPG)

You're ready to stream data from your board! Return to the OpenViBE Acquisition Server GUI and select "Play."

Return to the OpenViBE designer GUI. Click the play button from the top toolbar. A signal display window should pop up, displaying data as it streams from your OpenBCI board.

![image](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/OpenViBE_signal_live.JPG)

You're now streaming data from your OpenBCI board to OpenViBE! Feel free to explore the other tools OpenViBE has to offer.

## Method 2: Stream from the OpenBCI GUI to OpenViBE via LSL

Please, refer to the following screenshot, YouTube video and/or steps below. For example, you can stream Ganglion from the OpenBCI GUI to OpenVibe, as seen in the screenshot. Here is a [YouTube Video to document this method in detail.](https://www.youtube.com/watch?v=97rNewfbTKA)

**[Click here to download the OpenBCI-OpenViBE example XML File.](https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/files/Start_OBCI_Cyton.xml)** This file is a pre-made graph that will display both the EEG channels and the AUX channels. For the Cyton, the AUX channels correspond to accelerometer values in the three cardinal directions.

_We do not need the objects on the right to handle AUX channels. Sever the connection to the Aux data processing, since we will be sending just four channels TimeSeries data over LSL._

As you can see in the YouTube Video, we need to make a few modifications to the OpenBCI-OpenViBE XML for this to work with Ganglion sent over LSL. Refer to the comments in the example.

1.  Open the OpenBCI GUI.
2.  Start a session with any data mode.
3.  Open the Networking Widget and set Protocol to LSL from the dropdown in the top right of the widget.
4.  Select desired data type to stream.
5.  **IMPORTANT: In the OpenViBE Acquisition Server, select the Driver as LabStreamingLayer(LSL).**
6.  Click **Start** in the OpenBCI GUI Networking Widget.
7.  Click Connect and Play in the OpenViBE Acquisition Server.
8.  Click the Play button in the OpenViBE Designer GUI.

![OpenBCI GUI to OpenViBE Screenshot](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/Ganglion-Wifi-LSL-OpenVibe_screenshot.png)

Here is what the Acquisition Server Console Log should read when successfully connected:
![OpenBCI GUI to OpenViBE LSL Successful Connection](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/Ganglion-Wifi-LSL-OpenVibe_successMessage.png)

**Enjoy OpenBCI in OpenViBE!**

## Documentation and Resources

For more advanced tutorials using OpenBCI and OpenViBE, check out [Jeremy Frey's blog](http://blog.jfrey.info/). He has done both a [P300 Speller](http://blog.jfrey.info/2015/02/04/openbci-p300-coadapt/) and a [Motor Imagery Classifier](http://blog.jfrey.info/2015/03/03/openbci-motor-imagery/).

For an example of a more advanced OpenViBE setup with OpenBCI, open the attached [xml file](https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/files/Start_OBCI_Cyton.xml) in the OpenViBE designer GUI. This file is a pre-made graph that will display both the EEG channels and the AUX channels. For the Cyton, the AUX channels correspond to accelerometer values in the three cardinal directions.

To learn more about OpenViBE, take a look at their documentation [here](https://openvibe.inria.fr/documentation-index/).

Build something new with OpenBCI and OpenViBE? Post about it on our [Community page](https://openbci.com/community/)!
