export default function ImageFilePreview({
  className = "",
  imageClassName = "",
  ...props
}) {
  return (
    <div
      className={`h-64 w-full overflow-hidden rounded-lg ${className}`}
    >
      <img
        className={`h-full w-full object-contain ${imageClassName}`}
        {...props}
      />
    </div>
  );
}