import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ModalData {
  title: string;
  description: string;
  priority: string;
  size: string;
}

interface TaskModalProps {
  isOpen: boolean;
  modalData: ModalData;
  onModalDataChange: (data: ModalData) => void;
  onSave: () => void;
  onCancel: () => void;
  onOpenChange: (open: boolean) => void;
  isEditing?: boolean;
}

export default function TaskModal({
  isOpen,
  modalData,
  onModalDataChange,
  onSave,
  onCancel,
  onOpenChange,
  isEditing = false,
}: TaskModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Task" : "Add New Task"}</DialogTitle>
          <DialogDescription>
            {isEditing 
              ? "Update the task details below." 
              : "Create a new task with title, description, priority, and size."
            }
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Task title</Label>
            <Input
              id="title"
              value={modalData.title}
              onChange={(e) =>
                onModalDataChange({ ...modalData, title: e.target.value })
              }
              placeholder="Enter task title"
              className="text-xs"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Task description</Label>
            <Textarea
              id="description"
              value={modalData.description}
              onChange={(e) =>
                onModalDataChange({ ...modalData, description: e.target.value })
              }
              placeholder="Enter task description"
              rows={3}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={modalData.priority}
              onValueChange={(value) =>
                onModalDataChange({ ...modalData, priority: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="size">Size</Label>
            <Select
              value={modalData.size}
              onValueChange={(value) =>
                onModalDataChange({ ...modalData, size: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="S">S</SelectItem>
                <SelectItem value="M">M</SelectItem>
                <SelectItem value="L">L</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            onClick={onSave}
            className="bg-blue-500 hover:bg-blue-600"
          >
            {isEditing ? "Update" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}