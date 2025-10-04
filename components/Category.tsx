import React from "react";

type CategoryProps = {
  category: {
    name: string;
    count: number;
    totalCount: number;
    icon: string;   // keep image path same as before
  };
};

const Category: React.FC<CategoryProps> = ({ category }) => {
  const percentage =
    category.totalCount > 0
      ? (category.count / category.totalCount) * 100
      : 0;

  return (
    <div className="flex gap-4 p-4 rounded-xl bg-gray-100">
      {/* Icon - same image path */}
      <figure className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100">
        <img src={category.icon} width={20} height={20} alt={category.name} />
      </figure>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between text-sm">
          <h2 className="font-medium text-gray-800">{category.name}</h2>
          <h3 className="font-normal text-gray-600">{category.count}</h3>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="h-2 bg-blue-600"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Category;
