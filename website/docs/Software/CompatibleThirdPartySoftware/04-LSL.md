---
id: LSL
title: Lab Streaming Layer (LSL)
---

[Lab Streaming Layer](https://github.com/sccn/labstreaminglayer) (LSL) is a free, open-source system for streaming, synchronizing, and recording data from one or more devices. It is a good way to send your OpenBCI data to other programs or to your own code, for example, in Python, [MATLAB](Software/CompatibleThirdPartySoftware/01-Matlab.md#method-2-stream-live-time-series-data-from-the-openbci-gui-via-lsl), or [OpenViBE](Software/CompatibleThirdPartySoftware/03-OpenViBE.md).

This guide shows you how to stream data from the OpenBCI GUI over LSL, and then record it or use it in your own code.

## What You Need

To stream your data over LSL, you only need the [OpenBCI GUI](Software/OpenBCISoftware/01-OpenBCI_GUI.md).

LSL works with Python, MATLAB, C, C++, C#, and Java, so you can use the live stream in your own code. You need the LSL library for your programming language. The examples in this guide use Python, with the [`pylsl`](https://github.com/labstreaminglayer/pylsl) library. For the other languages, see the [LSL code examples](https://labstreaminglayer.readthedocs.io/dev/examples.html). Some programs, like [OpenViBE](Software/CompatibleThirdPartySoftware/03-OpenViBE.md), can also receive LSL streams directly.

[LabRecorder](https://github.com/labstreaminglayer/App-LabRecorder/releases), on the other hand, is a tool for recording LSL streams to a file. It can save streams from several devices together in one `.xdf` file. You only need it if you want to record. It is available for Windows, macOS, and Ubuntu.

## Stream from the OpenBCI GUI

1. Open the OpenBCI GUI and start a session with your board.
2. Open the **Networking** widget and select **LSL** from the protocol dropdown in the top right of the widget.
3. Choose the data type for each stream (for example, Time Series, FFT, or Band Power). You can send **up to three streams at once**.

   <div align="center">
       ![Networking Widget LSL](../../assets/SoftwareImages/OpenBCISoftware/GUIv6.0.0_Networking_LSL.png)
   </div>

4. Click **Start LSL Stream**.

:::important
Keep the widget for your chosen data type open in the GUI (for example, the FFT widget if you are streaming FFT data). See the [Networking widget guide](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#networking) for details.
:::

## Record with LabRecorder

1. Download and open [LabRecorder](https://github.com/labstreaminglayer/App-LabRecorder/releases).
2. With the GUI streaming, click **Update** in LabRecorder. Your GUI streams should appear in the list.

   ![Lab Recorder](../../assets/SoftwareImages/CompatibleThirdPartySoftwareImages/LabRecorder_Networking.png)

3. Select the streams you want, choose where to save the file, and click **Start**.

## Read the Stream in Python

The GUI's [Networking Test Kit](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/LSL) has ready-to-run Python scripts for LSL. For example:

| Script | What it does |
| --- | --- |
| [`lslStreamTest.py`](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/LSL/lslStreamTest.py) | Finds a stream of type `EEG`, reads it for 10 seconds, and prints the data and the sampling rate. Use it to check that the GUI is streaming correctly. |
| [`lslStreamTest_3Streams.py`](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/LSL/lslStreamTest_3Streams.py) | Reads three streams at the same time (types `EEG`, `AUX`, and `FOCUS`) and reports their sampling rates. |

The [LSL folder](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/LSL) has more examples, for FFT and band power data. Some of these were written for older GUI versions, so you may need to adjust them.

To run a script:

1. Download or clone the [OpenBCI_GUI repository](https://github.com/OpenBCI/OpenBCI_GUI).
2. Install the Python packages used by the scripts in the LSL folder:

   ```
   pip install pylsl numpy matplotlib brainflow
   ```

3. Start the LSL stream in the GUI, then run the script from the `Networking-Test-Kit/LSL/` folder:

   ```
   python lslStreamTest.py
   ```

There is also an [OpenBCI_LSL_Stream_Test.m](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/LSL/OpenBCI_LSL_Stream_Test.m) script for MATLAB. See the [MATLAB guide](Software/CompatibleThirdPartySoftware/01-Matlab.md#method-2-stream-live-time-series-data-from-the-openbci-gui-via-lsl) for how to set up LSL in MATLAB.

## Streaming to LSL Without the GUI

If you don't want to use the GUI, the Networking Test Kit also includes [`brainflow_lsl.py`](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/LSL/brainflow_lsl.py). It uses [BrainFlow](ForDevelopers/01-SoftwareDevelopment.md) to read data from the board and sends it as an LSL stream. The instructions are in the comments at the top of the script.

## Troubleshooting

- **LabRecorder or your script doesn't find the stream:** make sure you clicked **Start LSL Stream** in the GUI and that the GUI session is running. Then click **Update** in LabRecorder, or restart your script.
- **Streaming between two computers:** both computers must be on the same local network, and your firewall must allow LSL traffic.
- **Python can't find the LSL library (`liblsl`):** `pylsl` includes it on most computers, but on some Linux systems you need to install it separately. See the [pylsl README](https://github.com/labstreaminglayer/pylsl).
- For more help, see the [LSL documentation](https://labstreaminglayer.readthedocs.io/).

## Next Steps

- [MATLAB](Software/CompatibleThirdPartySoftware/01-Matlab.md#method-2-stream-live-time-series-data-from-the-openbci-gui-via-lsl): receive the LSL stream in MATLAB.
- [OpenViBE](Software/CompatibleThirdPartySoftware/03-OpenViBE.md): receive the LSL stream in the OpenViBE Acquisition Server.
