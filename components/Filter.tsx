"use client";

import { SearchIcon } from "lucide-react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

import { useDebouncedCallback } from "use-debounce";

export default function Filter({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();
  const params = new URLSearchParams(searchParams);
  const limit = searchParams.get("limit") || "16";
  const handleSearch = useDebouncedCallback((term: string) => {
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    params.set("page", "1");
    router.replace(`${pathName}?${params.toString()}`);
  }, 500);
  const handleShow = useDebouncedCallback((term: string) => {
    if (term) {
      params.set("limit", term);
    } else {
      params.delete("limit");
    }
    router.replace(`${pathName}?${params.toString()}`);
  }, 500);

  const handleSort = (term: string) => {
    if (term) {
      params.set("sortby", term);
    } else {
      params.delete("sortby");
    }
    router.replace(`${pathName}?${params.toString()}`);
  };
  return (
    <div className=" flex w-full justify-between items-center  px-12 py-3 bg-sky-500 dark:bg-sky-600 mb-4 shadow-lg gap-4 ">
      <div className=" relative flex  basis-2/3 md:basis-1/2 items-center ">
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <input
          className=" w-full  input"
          placeholder={placeholder}
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
          defaultValue={searchParams.get("query")?.toString()}
        />
        <SearchIcon className="absolute hidden md:block right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2  peer-focus:text-gray-900" />
      </div>
      <div className="flex gap-8   items-center">
        <div className="hidden md:flex gap-2 items-center  ">
          <label htmlFor="limit" className=" text-lg">
            Show
          </label>
          <input
            type="number"
            id="limit"
            defaultValue={limit}
            onChange={(e) => {
              handleShow(e.target.value);
            }}
            className="input w-18! "
          />
        </div>
        <div className="flex gap-2 items-center ">
          <label htmlFor="sorting" className=" text-lg text-nowrap">
            Sort By
          </label>
          <select
            name="sorting"
            id="sorting"
            className=" border input
                        rounded-lg   "
            onChange={(e) => {
              handleSort(e.target.value);
            }}
            defaultValue={"relevance"}
          >
            <option value="relevance">Relevance</option>
            <option value="title">Title</option>
            <option value="price">Price</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>
    </div>
  );
}
