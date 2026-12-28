# `eventbridgev2EventBus` Submodule <a name="`eventbridgev2EventBus` Submodule" id="@cdktn/provider-aws.eventbridgev2EventBus"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Eventbridgev2EventBus <a name="Eventbridgev2EventBus" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus | aws_eventbridgev2_event_bus}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBus(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  description: str = None,
  encryption_configuration: Eventbridgev2EventBusEncryptionConfiguration = None,
  region: str = None,
  storage_configuration: Eventbridgev2EventBusStorageConfiguration = None,
  tags: typing.Mapping[str] = None,
  timeouts: Eventbridgev2EventBusTimeouts = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#name \| Eventbridgev2EventBus#name}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.description">description</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#description \| Eventbridgev2EventBus#description}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#encryption_configuration \| Eventbridgev2EventBus#encryption_configuration}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.storageConfiguration">storage_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#storage_configuration \| Eventbridgev2EventBus#storage_configuration}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#tags \| Eventbridgev2EventBus#tags}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a></code> | timeouts block. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#name | Eventbridgev2EventBus#name}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.description"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#description | Eventbridgev2EventBus#description}.

---

##### `encryption_configuration`<sup>Optional</sup> <a name="encryption_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.encryptionConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#encryption_configuration | Eventbridgev2EventBus#encryption_configuration}.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.region"></a>

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#region | Eventbridgev2EventBus#region}

---

##### `storage_configuration`<sup>Optional</sup> <a name="storage_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.storageConfiguration"></a>

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#storage_configuration | Eventbridgev2EventBus#storage_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.tags"></a>

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#tags | Eventbridgev2EventBus#tags}.

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.Initializer.parameter.timeouts"></a>

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#timeouts | Eventbridgev2EventBus#timeouts}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putEncryptionConfiguration">put_encryption_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putStorageConfiguration">put_storage_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putTimeouts">put_timeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetEncryptionConfiguration">reset_encryption_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetRegion">reset_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetStorageConfiguration">reset_storage_configuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetTags">reset_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetTimeouts">reset_timeouts</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_encryption_configuration` <a name="put_encryption_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putEncryptionConfiguration"></a>

```python
def put_encryption_configuration(
  kms_key_identifier: str = None
) -> None
```

###### `kms_key_identifier`<sup>Optional</sup> <a name="kms_key_identifier" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putEncryptionConfiguration.parameter.kmsKeyIdentifier"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#kms_key_identifier | Eventbridgev2EventBus#kms_key_identifier}.

---

##### `put_storage_configuration` <a name="put_storage_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putStorageConfiguration"></a>

```python
def put_storage_configuration(
  retention_period_in_days: typing.Union[int, float] = None
) -> None
```

###### `retention_period_in_days`<sup>Optional</sup> <a name="retention_period_in_days" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putStorageConfiguration.parameter.retentionPeriodInDays"></a>

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#retention_period_in_days | Eventbridgev2EventBus#retention_period_in_days}.

---

##### `put_timeouts` <a name="put_timeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putTimeouts"></a>

```python
def put_timeouts(
  create: str = None,
  delete: str = None,
  update: str = None
) -> None
```

###### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putTimeouts.parameter.create"></a>

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#create | Eventbridgev2EventBus#create}

---

###### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putTimeouts.parameter.delete"></a>

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#delete | Eventbridgev2EventBus#delete}

---

###### `update`<sup>Optional</sup> <a name="update" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.putTimeouts.parameter.update"></a>

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#update | Eventbridgev2EventBus#update}

---

##### `reset_description` <a name="reset_description" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_encryption_configuration` <a name="reset_encryption_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetEncryptionConfiguration"></a>

```python
def reset_encryption_configuration() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetRegion"></a>

```python
def reset_region() -> None
```

##### `reset_storage_configuration` <a name="reset_storage_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetStorageConfiguration"></a>

```python
def reset_storage_configuration() -> None
```

##### `reset_tags` <a name="reset_tags" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetTags"></a>

```python
def reset_tags() -> None
```

##### `reset_timeouts` <a name="reset_timeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.resetTimeouts"></a>

```python
def reset_timeouts() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a Eventbridgev2EventBus resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isConstruct"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBus.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformElement"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBus.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformResource"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBus.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBus.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a Eventbridgev2EventBus resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the Eventbridgev2EventBus to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing Eventbridgev2EventBus that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Eventbridgev2EventBus to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.creationTime">creation_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference">Eventbridgev2EventBusEncryptionConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.lastModifiedTime">last_modified_time</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.state">state</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.stateReason">state_reason</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.storageConfiguration">storage_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference">Eventbridgev2EventBusStorageConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tagsAll">tags_all</a></code> | <code>cdktn.StringMap</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference">Eventbridgev2EventBusTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.descriptionInput">description_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.encryptionConfigurationInput">encryption_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.storageConfigurationInput">storage_configuration_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tagsInput">tags_input</a></code> | <code>typing.Mapping[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.timeoutsInput">timeouts_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.description">description</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `creation_time`<sup>Required</sup> <a name="creation_time" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.creationTime"></a>

```python
creation_time: str
```

- *Type:* str

---

##### `encryption_configuration`<sup>Required</sup> <a name="encryption_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.encryptionConfiguration"></a>

```python
encryption_configuration: Eventbridgev2EventBusEncryptionConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference">Eventbridgev2EventBusEncryptionConfigurationOutputReference</a>

---

##### `last_modified_time`<sup>Required</sup> <a name="last_modified_time" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.lastModifiedTime"></a>

```python
last_modified_time: str
```

- *Type:* str

---

##### `state`<sup>Required</sup> <a name="state" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.state"></a>

```python
state: str
```

- *Type:* str

---

##### `state_reason`<sup>Required</sup> <a name="state_reason" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.stateReason"></a>

```python
state_reason: str
```

- *Type:* str

---

##### `storage_configuration`<sup>Required</sup> <a name="storage_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.storageConfiguration"></a>

```python
storage_configuration: Eventbridgev2EventBusStorageConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference">Eventbridgev2EventBusStorageConfigurationOutputReference</a>

---

##### `tags_all`<sup>Required</sup> <a name="tags_all" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tagsAll"></a>

```python
tags_all: StringMap
```

- *Type:* cdktn.StringMap

---

##### `timeouts`<sup>Required</sup> <a name="timeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.timeouts"></a>

```python
timeouts: Eventbridgev2EventBusTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference">Eventbridgev2EventBusTimeoutsOutputReference</a>

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.descriptionInput"></a>

```python
description_input: str
```

- *Type:* str

---

##### `encryption_configuration_input`<sup>Optional</sup> <a name="encryption_configuration_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.encryptionConfigurationInput"></a>

```python
encryption_configuration_input: IResolvable | Eventbridgev2EventBusEncryptionConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a>

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `storage_configuration_input`<sup>Optional</sup> <a name="storage_configuration_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.storageConfigurationInput"></a>

```python
storage_configuration_input: IResolvable | Eventbridgev2EventBusStorageConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a>

---

##### `tags_input`<sup>Optional</sup> <a name="tags_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tagsInput"></a>

```python
tags_input: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

##### `timeouts_input`<sup>Optional</sup> <a name="timeouts_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.timeoutsInput"></a>

```python
timeouts_input: IResolvable | Eventbridgev2EventBusTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.description"></a>

```python
description: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBus.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### Eventbridgev2EventBusConfig <a name="Eventbridgev2EventBusConfig" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  name: str,
  description: str = None,
  encryption_configuration: Eventbridgev2EventBusEncryptionConfiguration = None,
  region: str = None,
  storage_configuration: Eventbridgev2EventBusStorageConfiguration = None,
  tags: typing.Mapping[str] = None,
  timeouts: Eventbridgev2EventBusTimeouts = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#name \| Eventbridgev2EventBus#name}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.description">description</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#description \| Eventbridgev2EventBus#description}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.encryptionConfiguration">encryption_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#encryption_configuration \| Eventbridgev2EventBus#encryption_configuration}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.storageConfiguration">storage_configuration</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#storage_configuration \| Eventbridgev2EventBus#storage_configuration}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#tags \| Eventbridgev2EventBus#tags}. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.timeouts">timeouts</a></code> | <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a></code> | timeouts block. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#name | Eventbridgev2EventBus#name}.

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.description"></a>

```python
description: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#description | Eventbridgev2EventBus#description}.

---

##### `encryption_configuration`<sup>Optional</sup> <a name="encryption_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.encryptionConfiguration"></a>

```python
encryption_configuration: Eventbridgev2EventBusEncryptionConfiguration
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#encryption_configuration | Eventbridgev2EventBus#encryption_configuration}.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.region"></a>

```python
region: str
```

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#region | Eventbridgev2EventBus#region}

---

##### `storage_configuration`<sup>Optional</sup> <a name="storage_configuration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.storageConfiguration"></a>

```python
storage_configuration: Eventbridgev2EventBusStorageConfiguration
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#storage_configuration | Eventbridgev2EventBus#storage_configuration}.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#tags | Eventbridgev2EventBus#tags}.

---

##### `timeouts`<sup>Optional</sup> <a name="timeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusConfig.property.timeouts"></a>

```python
timeouts: Eventbridgev2EventBusTimeouts
```

- *Type:* <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#timeouts | Eventbridgev2EventBus#timeouts}

---

### Eventbridgev2EventBusEncryptionConfiguration <a name="Eventbridgev2EventBusEncryptionConfiguration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration(
  kms_key_identifier: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration.property.kmsKeyIdentifier">kms_key_identifier</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#kms_key_identifier \| Eventbridgev2EventBus#kms_key_identifier}. |

---

##### `kms_key_identifier`<sup>Optional</sup> <a name="kms_key_identifier" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration.property.kmsKeyIdentifier"></a>

```python
kms_key_identifier: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#kms_key_identifier | Eventbridgev2EventBus#kms_key_identifier}.

---

### Eventbridgev2EventBusStorageConfiguration <a name="Eventbridgev2EventBusStorageConfiguration" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration(
  retention_period_in_days: typing.Union[int, float] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration.property.retentionPeriodInDays">retention_period_in_days</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#retention_period_in_days \| Eventbridgev2EventBus#retention_period_in_days}. |

---

##### `retention_period_in_days`<sup>Optional</sup> <a name="retention_period_in_days" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration.property.retentionPeriodInDays"></a>

```python
retention_period_in_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#retention_period_in_days | Eventbridgev2EventBus#retention_period_in_days}.

---

### Eventbridgev2EventBusTimeouts <a name="Eventbridgev2EventBusTimeouts" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusTimeouts(
  create: str = None,
  delete: str = None,
  update: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.create">create</a></code> | <code>str</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.delete">delete</a></code> | <code>str</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.update">update</a></code> | <code>str</code> | A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). |

---

##### `create`<sup>Optional</sup> <a name="create" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.create"></a>

```python
create: str
```

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#create | Eventbridgev2EventBus#create}

---

##### `delete`<sup>Optional</sup> <a name="delete" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.delete"></a>

```python
delete: str
```

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#delete | Eventbridgev2EventBus#delete}

---

##### `update`<sup>Optional</sup> <a name="update" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts.property.update"></a>

```python
update: str
```

- *Type:* str

A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/eventbridgev2_event_bus#update | Eventbridgev2EventBus#update}

---

## Classes <a name="Classes" id="Classes"></a>

### Eventbridgev2EventBusEncryptionConfigurationOutputReference <a name="Eventbridgev2EventBusEncryptionConfigurationOutputReference" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.resetKmsKeyIdentifier">reset_kms_key_identifier</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_kms_key_identifier` <a name="reset_kms_key_identifier" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.resetKmsKeyIdentifier"></a>

```python
def reset_kms_key_identifier() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.kmsKeyIdentifierInput">kms_key_identifier_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.kmsKeyIdentifier">kms_key_identifier</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `kms_key_identifier_input`<sup>Optional</sup> <a name="kms_key_identifier_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.kmsKeyIdentifierInput"></a>

```python
kms_key_identifier_input: str
```

- *Type:* str

---

##### `kms_key_identifier`<sup>Required</sup> <a name="kms_key_identifier" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.kmsKeyIdentifier"></a>

```python
kms_key_identifier: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Eventbridgev2EventBusEncryptionConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusEncryptionConfiguration">Eventbridgev2EventBusEncryptionConfiguration</a>

---


### Eventbridgev2EventBusStorageConfigurationOutputReference <a name="Eventbridgev2EventBusStorageConfigurationOutputReference" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.resetRetentionPeriodInDays">reset_retention_period_in_days</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_retention_period_in_days` <a name="reset_retention_period_in_days" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.resetRetentionPeriodInDays"></a>

```python
def reset_retention_period_in_days() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.retentionPeriodInDaysInput">retention_period_in_days_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.retentionPeriodInDays">retention_period_in_days</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `retention_period_in_days_input`<sup>Optional</sup> <a name="retention_period_in_days_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.retentionPeriodInDaysInput"></a>

```python
retention_period_in_days_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `retention_period_in_days`<sup>Required</sup> <a name="retention_period_in_days" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.retentionPeriodInDays"></a>

```python
retention_period_in_days: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Eventbridgev2EventBusStorageConfiguration
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusStorageConfiguration">Eventbridgev2EventBusStorageConfiguration</a>

---


### Eventbridgev2EventBusTimeoutsOutputReference <a name="Eventbridgev2EventBusTimeoutsOutputReference" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import eventbridgev2_event_bus

eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetCreate">reset_create</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetDelete">reset_delete</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetUpdate">reset_update</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_create` <a name="reset_create" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetCreate"></a>

```python
def reset_create() -> None
```

##### `reset_delete` <a name="reset_delete" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetDelete"></a>

```python
def reset_delete() -> None
```

##### `reset_update` <a name="reset_update" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.resetUpdate"></a>

```python
def reset_update() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.createInput">create_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.deleteInput">delete_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.updateInput">update_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.create">create</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.delete">delete</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.update">update</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `create_input`<sup>Optional</sup> <a name="create_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.createInput"></a>

```python
create_input: str
```

- *Type:* str

---

##### `delete_input`<sup>Optional</sup> <a name="delete_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.deleteInput"></a>

```python
delete_input: str
```

- *Type:* str

---

##### `update_input`<sup>Optional</sup> <a name="update_input" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.updateInput"></a>

```python
update_input: str
```

- *Type:* str

---

##### `create`<sup>Required</sup> <a name="create" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.create"></a>

```python
create: str
```

- *Type:* str

---

##### `delete`<sup>Required</sup> <a name="delete" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.delete"></a>

```python
delete: str
```

- *Type:* str

---

##### `update`<sup>Required</sup> <a name="update" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.update"></a>

```python
update: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeoutsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | Eventbridgev2EventBusTimeouts
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.eventbridgev2EventBus.Eventbridgev2EventBusTimeouts">Eventbridgev2EventBusTimeouts</a>

---



