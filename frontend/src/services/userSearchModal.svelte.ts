const status = $state<{
  isOpen: boolean;
}>({
  isOpen: false,
});

export const userSearchModal = {
  get status() {
    return status;
  },
  open() {
    status.isOpen = true;
  },
  close() {
    status.isOpen = false;
  },
};
