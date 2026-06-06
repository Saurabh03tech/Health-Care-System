import React from "react";

import { useParams } from "react-router-dom";

import { JitsiMeeting } from "@jitsi/react-sdk";

const VideoConsultation = () => {

  // =========================================
  // Room ID
  // =========================================

  const { roomId } = useParams();

  return (

    <div className="h-screen w-full">

      <JitsiMeeting

        roomName={roomId}

        configOverwrite={{

          startWithAudioMuted: false,

          startWithVideoMuted: false,

        }}

        interfaceConfigOverwrite={{

          SHOW_JITSI_WATERMARK: false,

        }}

        getIFrameRef={(iframeRef) => {

          iframeRef.style.height =
            "100vh";

        }}

      />

    </div>
  );
};

export default VideoConsultation;