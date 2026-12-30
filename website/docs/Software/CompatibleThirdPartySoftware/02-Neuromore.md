---
id: Neuromore
title: Neuromore
---

[Neuromore Studio](https://github.com/neuromore/studio) is an EEG streaming and processing studio. Like [BrainBay](Software/CompatibleThirdPartySoftware/05-BrainBay.md) and [BioEra](Software/CompatibleThirdPartySoftware/06-BioEra.md), it is a visual environment used to process signals in real time.

:::note
This guide was written for an older version of Neuromore Studio, and the screenshots come from that version. According to the [Neuromore Studio README](https://github.com/neuromore/studio), Studio requires signing in with a neuromore account and has no offline mode.
:::

## Which OpenBCI Boards Are Supported?

According to [Neuromore's biosensor documentation](https://docs.neuromore.com/neuromore-studio/biosensors/):

| Board | Status (per Neuromore) | Connection |
| --- | --- | --- |
| Cyton | Supported | Built-in OpenBCI driver (USB Dongle), or BrainFlow |
| Cyton + Daisy | Beta | Built-in OpenBCI driver (USB Dongle), or BrainFlow |
| Ganglion | Beta | BrainFlow only |

This guide shows the built-in driver with a Cyton.

## Setting Up Your Environment

Neuromore Studio has downloads for **Windows**, **macOS**, and **Ubuntu Linux** on its [GitHub releases page](https://github.com/neuromore/studio/releases).

Before connecting your board, follow the FTDI fix for your operating system so the Dongle streams smoothly:

- [FTDI Buffer Fix on Windows](Troubleshooting/04-FTDI_Fix_Windows.md)
- [FTDI Buffer Fix on Mac](Troubleshooting/05-FTDI_Driver_Fix_Mac.md)
- [FTDI Buffer Fix on Linux](Troubleshooting/03-FTDI_Fix_Linux.md)

## Installation

Download the latest version of Neuromore Studio for your operating system from the [Neuromore Studio releases page](https://github.com/neuromore/studio/releases) and install it.

## Getting Started

Open the Neuromore Studio application. A demo will begin playing, displaying example EEG data.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/Neruomore_opening_screen.png" width="80%" />

## Livestream from OpenBCI to Neuromore

First, connect your OpenBCI board to your computer. Make sure to follow these steps:

**Windows**: Make sure your board is recognized as a COM port and that its latency is set to 1 ms. For troubleshooting, read our [OpenBCI on Windows tutorial](Troubleshooting/04-FTDI_Fix_Windows.md).

**MacOS**: Make sure your board is connected and visible as a device. To check, you can type `ls /dev/tty.*` in your terminal. An example of a connected OpenBCI board should look like this:

```

YourName-MacBook-Pro:~ YourName$ ls /dev/tty.*
		/dev/tty.OpenBCI-DN00959R

```

Now, to connect to your OpenBCI board from within Neuromore, click the magnifying glass under "Devices" in the top right corner. This will prompt Neuromore to search for new devices. You should see an OpenBCI logo appear, and data from your board will start streaming at the top of the Neuromore window.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_openBCI_connected.png" width="80%" />

#### Troubleshooting

If your OBCI Board doesn't show up in Neuromore Studio, try the following steps:

1.  Check dongle's underside switch is set to GPIO6.
2.  Check that your OBCI Board battery is fully charged. Use the USB battery charger included with your board kit.
3.  Close Neuromore, turn OBCI Board OFF, unplug dongle.
4.  Replug dongle, and reconnect OBCI board and dongle via [these steps](https://docs.openbci.com/Troubleshooting/minimizingNoise/#check-cyton---gui-connection).
5.  Open Neuromore Studio again.

**NOTE:** If your board is connected properly, Neuromore should have no trouble connecting to it.

## Exploring the Getting Started Example

To get started with Neuromore, open the "Getting Started" classifier in the OpenBCI folder of the "Back-End File System" pane:

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/obci_gs_loc.png" width="50%" />

An example of Neuromore's visual programming language will appear. Click the wrench-and-screwdriver icon to hide the Node Palette pane if necessary.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_getting_started.png" width="80%" />

Neuromore calls these graphs of interconnected processing units "Classifiers". The basic structure of a classifier consists of an input device (such as the Cyton) connected to processing nodes that end in some sort of output node.

Some of the output nodes produce visual output, like graphs in the time or frequency domain. However, the default Neuromore Studio layout doesn't have windows open for those outputs. To add a window for time-domain outputs, click on the View tab of the toolbar, then Add -&gt; Signal View.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_adding_signal_view.png" width="50%" />

A new window will appear. Click and drag the window to a convenient place in the Neuromore Studio Layout - it should snap into place, like below.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_signal_view.png" width="80%" />

If you look at the Classifier window, you will notice there are three "output" nodes (nodes with an eye symbol): Filtered Raw, Filtered FFT, and Viewer. The Filtered Raw and View symbols are time-domain, and are the two symbols in the Signal View.

To add a window for frequency-domain outputs, click on View -&gt; Add -&gt; Spectrum View. Reposition the new window to a convenient place. You should see one signal, the Filtered FFT node.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_spectrum_view.png" width="80%" />

Want to double-check which signal corresponds to which output? Double click on one of the output nodes in the Classifier window. This should expand the Node Palette window. Display the Attributes tab and select "Custom Color". Double click on the block of color that appears to choose the color of your signal.

In the example below, I selected the "Filtered Raw" node, and set the color to bright green. The corresponding signal is now bright green in the Signal View window.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/Third_party_software/neuromore_color_coded_signals.png" width="80%" />

Now you're able to view the signals from your output nodes in your Classifier!

This sort of graphical programming (or [visual programming](https://en.wikipedia.org/wiki/Visual_programming_language)) also appears in very popular programs like [PureData](https://puredata.info/) and [MAX](<https://en.wikipedia.org/wiki/Max_(software)>) for more general purposes and [OpenViBE](Software/CompatibleThirdPartySoftware/03-OpenViBE.md) and of course neuromore for EEG specific processing.

The basic idea is that a stream of data that originates at the input device can then be mapped, processed and transformed into outputs that are useful, informative or just plain cool.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/master/assets/images/alpha-detect-gs.png" width="100%" />

The getting started example for OpenBCI in the neuromore Studio explores these areas and how to properly use the graphical programming interface.

The best example within the classifier is perhaps the dynamic alpha detector.

This alpha detector maintains a 30 sec average of the ratio between the alpha (8-12 Hz) and the background signal intensity. The detector itself reports an alpha reward that is dynamically changed by the average alpha/background ratio. This system is adaptive to lower or high alpha environments and makes alpha rewards harder when the average alpha ratio is high and vice-versa.

By changing the "sensibility" parameter node you can then manually tune the relative "difficulty" that is necessary to attain an alpha detection.

This system is flexible to different electrodes and electrode placement as it adjusts dynamically its expectations of what alpha "looks like".

From this example we can see the power of statistics and simple logic that can easily be incorporated through visual programming into a complex and robust system.

## Documentation and Resources

- [Neuromore biosensor documentation](https://docs.neuromore.com/neuromore-studio/biosensors/)
- [Neuromore Studio on GitHub](https://github.com/neuromore/studio)
- [Video tutorials](https://www.youtube.com/channel/UCAOU6SsvwCwC30hJaFLhWgw)
- [Graphical Programming](http://c2.com/cgi/wiki?GraphicalProgrammingLanguage)

Did you use Neuromore and OpenBCI to build something new? Post about it on our [Community page](https://openbci.com/community/)!
