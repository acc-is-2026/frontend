import DeleteAccountModal from "@/components/profile/DeleteAccountModal";
import EditProfileModal from "@/components/profile/EditProfileModal";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/utils/getErrorMessage.util";
import { ActionIcon, Avatar, Box, Group, Menu, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import {
  IconDotsVertical,
  IconKey,
  IconLogout,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const ProfileHeader = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authService.logout();
    navigate("/login", { replace: true });
  };

  const handleChangePassword = async () => {
    if (!user?.email) return;

    try {
      await authService.forgotPassword(user.email.trim().toLowerCase());
      notifications.show({
        color: "primary",
        title: "Check your inbox",
        message: `We sent a password reset link to ${user.email}.`,
      });
    } catch (err) {
      notifications.show({
        color: "red",
        title: "Couldn't send email",
        message: getErrorMessage(err, "Something went wrong. Try again..."),
      });
    }
  };

  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);

  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);

  const handleEditProfile = () => openEdit();

  const handleDeleteAccount = () => openDelete();

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : "";

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <Group justify="space-between" align="center" wrap="nowrap">
      <Group gap="md" wrap="nowrap">
        <Avatar size="lg" radius="xl" color="primary">
          {initials}
        </Avatar>
        <Box>
          <Text size="lg" fw={700}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text size="sm" c="dimmed">
            {user?.email}
          </Text>
          {memberSince && (
            <Text size="xs" c="dimmed">
              Member since {memberSince}
            </Text>
          )}
        </Box>
      </Group>

      <Menu shadow="md" width={200} position="bottom-end" withinPortal>
        <Menu.Target>
          <ActionIcon variant="subtle" size="lg" aria-label="Profile options">
            <IconDotsVertical size={18} />
          </ActionIcon>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Item
            leftSection={<IconPencil size={16} />}
            onClick={handleEditProfile}
          >
            Edit profile
          </Menu.Item>
          <Menu.Item
            leftSection={<IconKey size={16} />}
            onClick={handleChangePassword}
          >
            Change password
          </Menu.Item>

          <Menu.Item
            leftSection={<IconLogout size={16} />}
            onClick={handleLogout}
          >
            Sign out
          </Menu.Item>

          <Menu.Divider />

          <Menu.Item
            color="red"
            leftSection={<IconTrash size={16} />}
            onClick={handleDeleteAccount}
          >
            Delete account
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      <EditProfileModal opened={editOpened} onClose={closeEdit} />
      <DeleteAccountModal opened={deleteOpened} onClose={closeDelete} />
    </Group>
  );
};

export default ProfileHeader;
