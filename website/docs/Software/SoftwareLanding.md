---
id: SoftwareLanding
title: Software
---

This page introduces the software options you can use to work with your OpenBCI board (Cyton, Cyton + Daisy, or Ganglion).

The page is organized in this order:

1. **[OpenBCI Software](#openbci-software)**: the OpenBCI GUI, our free app to see, record, and stream your data, and what you can do with it.
2. **[Using Your Own Code: BrainFlow](#using-your-own-code-brainflow)**: a free library to connect to your board from Python, MATLAB, C++, and other languages.
3. **[Other Compatible Software](#other-compatible-software)**: programs made by other teams that also work with OpenBCI boards.

## OpenBCI Software

If you are just starting out, begin with our **OpenBCI GUI**: it is free, it works with every current OpenBCI board, and it is the easiest way to check that your hardware is working. As your project grows, the GUI also lets you do more advanced things, like marking events in your recording, sending live data to other programs, or controlling a device with your signals.

This [YouTube video](https://www.youtube.com/watch?v=XktF8OhHH4A) shows the OpenBCI GUI streaming live data from an [8-channel Cyton board](https://shop.openbci.com/collections/frontpage/products/cyton-biosensing-board-8-channel) with an [EEG Headband Kit](https://shop.openbci.com/collections/frontpage/products/openbci-eeg-headband-kit).

These guides cover the GUI in depth:

- **[The OpenBCI GUI](Software/OpenBCISoftware/01-OpenBCI_GUI.md)**: install the GUI, connect your board, record data, and find your saved files.
- **[GUI Widget Guide](Software/OpenBCISoftware/02_GUI_Widget_Guide.md)**: widgets are the panels inside the GUI. This guide explains what each one does (Time Series, FFT, Band Power, Networking, Marker, and more) and how to build your own.
- **[NeuroFly Toolkit](Software/OpenBCISoftware/NeuroFly_Toolkit.md)**: a tutorial that uses the GUI to control a joystick with muscle (EMG) signals.

**Looking for something specific?** This table lists common tasks and shows where to find how to do each one in the GUI:

| I want to... | How to do it in the GUI |
| --- | --- |
| See my signals, check electrode contact, and record data | [Start a session](Software/OpenBCISoftware/01-OpenBCI_GUI.md), check [impedance](Software/OpenBCISoftware/01-OpenBCI_GUI.md#impedance-testing), and [find your recordings](Software/OpenBCISoftware/01-OpenBCI_GUI.md#access-recorded-data) |
| Add event markers to my recording, to log when an event occurs (for example, stimulus onset or a participant response) | [Marker widget](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#marker): add markers with on-screen buttons, keyboard shortcuts, or UDP messages from another program, such as your experiment script. Markers are saved in a separate column of your recording files. |
| Send live data to my own code or another app | [Networking widget](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#networking): sends raw data, or data the GUI has already processed (like FFT or band power), using Serial, UDP, LSL, or OSC. To test your connection, use the scripts in the [Networking Test Kit](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit). |
| Analyze my data in MATLAB | Record in the GUI and open the file in MATLAB, or stream live data over LSL. For live data in your own MATLAB code, the [MATLAB guide](Software/CompatibleThirdPartySoftware/01-Matlab.md) recommends BrainFlow (see [Using Your Own Code](#using-your-own-code-brainflow)). |
| Record data in sync with other devices | Networking widget → LSL: Send your data over LSL with the Networking widget. See the [LSL guide](Software/CompatibleThirdPartySoftware/04-LSL.md) to record it or read it in your own code. |
| Do neurofeedback (get real-time feedback based on brain activity) | For example, the [Focus widget](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#focus-widget), which can play a sound as feedback, or the [Band Power widget](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#band-power). |
| Control a device or app with my signals (Arduino, drone, game) | For example, the [EMG Joystick widget](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#emg-joystick) (see the [NeuroFly Toolkit](Software/OpenBCISoftware/NeuroFly_Toolkit.md), the setup OpenBCI used to fly a drone), or sending data to an Arduino over [Serial](Software/OpenBCISoftware/02_GUI_Widget_Guide.md#serial). |

## Using Your Own Code: BrainFlow

[BrainFlow](https://brainflow.org/) is a free, open-source library with an API (a set of functions you call from your own code) to connect to your board, start and stop streaming, and read the data. BrainFlow talks to the board directly, so you don't need the OpenBCI GUI, but you do need to write your own code. It works with Python, C++, C#, Java, MATLAB, R, Julia, Rust, and Node.js.

:::caution Only one program can connect to your board at a time
Either the GUI or your BrainFlow code can connect to the board, not both. Before you run your code, stop the session in the GUI (or close it), or the connection will fail. If you want to use the GUI and your code at the same time, one of them connects to the board and shares the data with the other. See the last two rows of the table below.
:::

These resources will help you get started with BrainFlow:

- [Software Development with BrainFlow](ForDevelopers/01-SoftwareDevelopment.md): our guide, with links to installation guides, API references, and code samples for each language.
- [BrainFlow documentation](https://brainflow.readthedocs.io/en/stable/): the official BrainFlow docs.
- [BrainFlow supported OpenBCI boards](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html#openbci): the settings you need for Cyton, Cyton + Daisy, and Ganglion.
- [MATLAB](Software/CompatibleThirdPartySoftware/01-Matlab.md#using-brainflow-recommended): our guide to connecting to your OpenBCI board from MATLAB using BrainFlow.

**Looking for something specific?** This table lists common tasks and shows where to find how to do each one with BrainFlow. The examples below are in Python; the [code samples page](https://brainflow.readthedocs.io/en/stable/Examples.html) has examples for the other languages too.

| I want to... | How to do it with BrainFlow |
| --- | --- |
| Connect to my board and start or stop streaming | Create a `BoardShim` with the [settings for your OpenBCI board](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html#openbci). Then `prepare_session()` connects to your board and `start_stream()` starts streaming. To finish, call `stop_stream()`, then `release_session()`. See the [get data from a board](https://brainflow.readthedocs.io/en/stable/Examples.html#python-get-data-from-a-board) example. |
| Get live data | `get_board_data()` gets all the data collected so far and removes it from BrainFlow's buffer. `get_current_board_data(n)` gets the latest `n` samples without removing them, so you can work with short windows of data and process them in real time. See the [get data from a board](https://brainflow.readthedocs.io/en/stable/Examples.html#python-get-data-from-a-board) example. |
| Plot my signals in real time | Call `get_current_board_data(n)` repeatedly to get the latest samples and update your plot. See the [real-time plot](https://brainflow.readthedocs.io/en/stable/Examples.html#python-real-time-plot) example, which uses the pyqtgraph library. |
| Add event markers to my recording, to log when an event occurs (for example, stimulus onset or a participant response) | `insert_marker`. See the [markers](https://brainflow.readthedocs.io/en/stable/Examples.html#python-markers) example. |
| Save my data to a file and read it later | `DataFilter.write_file()` and `DataFilter.read_file()`. See the [read and write file](https://brainflow.readthedocs.io/en/stable/Examples.html#python-read-write-file) example. |
| Filter my data or remove noise | For example, `DataFilter.perform_bandpass()` to keep a frequency range, or `DataFilter.remove_environmental_noise()` to remove power line noise (50 or 60 Hz). See the [signal filtering](https://brainflow.readthedocs.io/en/stable/Examples.html#python-signal-filtering) and [denoising](https://brainflow.readthedocs.io/en/stable/Examples.html#python-denoising) examples. |
| Record data in sync with other devices | Publish your board's data as an LSL stream, so it can be recorded together with other devices (for example, with LabRecorder). The [`brainflow_lsl.py`](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/LSL/brainflow_lsl.py) script in the Networking Test Kit does this with BrainFlow. See the [LSL guide](Software/CompatibleThirdPartySoftware/04-LSL.md#streaming-to-lsl-without-the-gui). |
| See my data in the GUI while my code is running | Send the data from your code with `add_streamer()`, and select **Streaming (from external)** in the GUI. See [External Process to GUI](Software/OpenBCISoftware/01-OpenBCI_GUI.md#external-process-to-gui). |
| Read data in my code while the GUI is connected to the board | Turn on the GUI's **BrainFlow Streamer** (Network option), and read that stream in your code with `BoardIds.STREAMING_BOARD`. See [GUI to External Process](Software/OpenBCISoftware/01-OpenBCI_GUI.md#gui-to-external-process). |

## Other Compatible Software

These are some of the programs made by other teams that also work with OpenBCI boards. They let you build a processing pipeline by connecting blocks on screen, without writing code. We include a guide for using each one with your OpenBCI board: click its name in the table below.

:::note
OpenBCI does not maintain these programs, and their guides were written for older versions of the software. Some of these programs are no longer updated often. For most projects, we recommend the [OpenBCI GUI](#openbci-software) or [BrainFlow](#using-your-own-code-brainflow).
:::

| Software | What it is for | Cost and system | Connects through |
| --- | --- | --- | --- |
| [OpenViBE](Software/CompatibleThirdPartySoftware/03-OpenViBE.md) | Brain-computer interface (BCI) experiments | Free, open source. Windows and Linux. | Built-in driver (Cyton only), or LSL from the GUI |
| [BrainBay](Software/CompatibleThirdPartySoftware/05-BrainBay.md) | Biofeedback and neurofeedback | Free, open source. Windows. | Built-in driver, or BrainFlow |
| [Neuromore](Software/CompatibleThirdPartySoftware/02-Neuromore.md) | Real-time neurofeedback | Free, needs a neuromore account. Windows, macOS, and Ubuntu. | Built-in driver, or BrainFlow |
| [BioEra](Software/CompatibleThirdPartySoftware/06-BioEra.md) | Biofeedback | Commercial, with a free trial. Windows. | Built-in driver |
