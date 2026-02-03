import Image from "next/image";

export default function ProductGallery({ images }: { images: string[] }) {
  return (
    <div>
      <div className="relative h-96 mb-4">
        <Image
          src={images[0]}
          alt="Product"
          fill
          className="object-cover rounded-xl"
        />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <div key={i} className="relative h-20 border rounded-lg">
            <Image
              src={img}
              alt="Thumbnail"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
