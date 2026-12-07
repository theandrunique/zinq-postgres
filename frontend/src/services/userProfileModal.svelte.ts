const status = $state<{
  isOpen: boolean;
  userId: string | null;
}>({
  isOpen: false,
  userId: null,
});

export const userProfileModal = {
  get status() {
    return status;
  },
  open(userId: string) {
    status.userId = userId;
    status.isOpen = true;
  },
  close() {
    status.isOpen = false;
  },
};
