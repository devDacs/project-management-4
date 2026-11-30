"use client";

import { useEffect, useState } from "react";
import { useSearchQuery } from "../services/searchApi";
import { debounce } from "lodash";
import Header from "@/components/ui/Header";
import { TaskCard } from "@/features/tasks";
import { ProjectCard } from "@/features/projects";
import { UserCard } from "@/features/users";

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: searchResults,
    isLoading,
    isError,
  } = useSearchQuery(
    { searchTerm },
    {
      skip: searchTerm.length < 2,
    },
  );

  const handleSearch = debounce((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.trim());
  }, 500);

  useEffect(() => {
    return handleSearch.cancel;
  }, [handleSearch.cancel]);

  return (
    <div className="p-8">
      {/* HEADER */}
      <Header name="Search" />

      <input
        type="search"
        placeholder="Search..."
        className="w-1/2 rounded border p-3 shadow focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white xl:w-1/4"
        onChange={handleSearch}
      />

      {/* RESULTS */}
      <div className="p-5">
        {isLoading && <p>Searching...</p>}

        {isError && <p>Failed to load search results.</p>}

        {!isLoading && !isError && searchResults && (
          <div>
            {searchResults.tasks && searchResults.tasks.length > 0 && (
              <Header name="Tasks" isSmallText />
            )}

            {searchResults.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}

            {searchResults.projects && searchResults.projects.length > 0 && (
              <Header name="Projects" isSmallText />
            )}

            {searchResults.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}

            {searchResults.users && searchResults.users.length > 0 && (
              <Header name="Users" isSmallText />
            )}

            {searchResults.users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
