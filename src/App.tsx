import { Header } from "@/components/layout/Header";
import { TaskForm, TaskList, TaskFilters, TaskCounter } from "@/components/tasks";
import { useTasks } from "@/hooks/useTasks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

function App() {
  const {
    filteredTasks,
    stats,
    isLoading,
    isOperating,
    error,
    searchQuery,
    filterStatus,
    setSearchQuery,
    setFilterStatus,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="w-full lg:w-86 shrink-0">
            <Card className="lg:sticky lg:top-20">
              <CardHeader>
                <CardTitle className="text-base">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <TaskFilters
                  searchQuery={searchQuery}
                  filterStatus={filterStatus}
                  onSearchChange={setSearchQuery}
                  onFilterChange={setFilterStatus}
                />
                
                <div className="pt-4 border-t border-border">
                  <TaskCounter stats={stats} />
                </div>
              </CardContent>
            </Card>
          </aside>

          <main className="flex-1 min-w-0">
            <Card className="mb-6">
            <CardHeader>
                <CardTitle className="text-base">Create a new task</CardTitle>
              </CardHeader>
              <CardContent>
                <TaskForm onSubmit={addTask} isSubmitting={isOperating} />
              </CardContent>
            </Card>

            <TaskList
              tasks={filteredTasks}
              isLoading={isLoading}
              hasSearchQuery={searchQuery !== "" || filterStatus !== "all"}
              onToggle={toggleTask}
              onUpdate={updateTask}
              onDelete={deleteTask}
            />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
