import { useInView } from "react-intersection-observer";

interface Props extends React.DetailedHTMLProps<React.VideoHTMLAttributes<HTMLVideoElement>, HTMLVideoElement> {

}

function AutoPlayVideo(props: Props) {
  const { ref } = useInView({
    onChange: (inView, entry) => {
      const video = entry.target as HTMLVideoElement;
      
      if (inView)
        video.play();

      else
        video.pause();
    }  
  });

  return (
    <video
      ref={ref}
      loop
      muted
      {...props}
    />
  );
}

export default AutoPlayVideo;